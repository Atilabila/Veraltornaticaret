import assert from "node:assert/strict";
import test from "node:test";

type Call = unknown[];

function installDom(href: string) {
    const store = new Map<string, string>();
    const calls: Call[] = [];
    const gtag = (...args: unknown[]) => {
        calls.push(args);
    };
    const windowValue = {
        gtag,
        location: { pathname: new URL(href).pathname, href },
        open: () => null,
    };
    Object.assign(globalThis, {
        window: windowValue,
        document: { title: "Sayfa" },
        localStorage: {
            getItem: (key: string) => store.get(key) ?? null,
            setItem: (key: string, value: string) => {
                store.set(key, value);
            },
            removeItem: (key: string) => {
                store.delete(key);
            },
        },
    });
    (globalThis as { window: typeof windowValue }).window = windowValue;
    return { store, calls, windowValue };
}

test("onaysızken page_view gitmez; kabulde config ve page_view gider", async () => {
    const { store, calls } = installDom("https://www.veralteneketicaret.com/kvkk");
    const gtag = await import(`./gtag?case=consent-${Date.now()}`);

    gtag.trackPageView();
    assert.equal(calls.some((call) => call[0] === "event" && call[1] === "page_view"), false);

    store.set("veral_cookie_consent", "accepted");
    gtag.updateConsent(true);

    assert.deepEqual(calls[0]?.slice(0, 2), ["consent", "update"]);
    assert.equal((calls[0]?.[2] as { analytics_storage: string }).analytics_storage, "granted");
    assert.equal(calls.some((call) => call[0] === "config" && call[1] === "G-JGCQ18685Y"), true);
    const pageView = calls.find((call) => call[0] === "event" && call[1] === "page_view");
    assert.ok(pageView);
    assert.equal((pageView[2] as { page_path: string }).page_path, "/kvkk");
    assert.equal(
        (pageView[2] as { page_location: string }).page_location,
        "https://www.veralteneketicaret.com/kvkk"
    );

    const before = calls.length;
    gtag.trackPageView();
    assert.equal(calls.length, before);
});

test("red sonrası page_view gönderilmez", async () => {
    const { calls } = installDom("https://www.veralteneketicaret.com/cerez");
    const gtag = await import(`./gtag?case=decline-${Date.now()}`);
    gtag.updateConsent(false);
    assert.equal(calls.some((call) => call[1] === "page_view"), false);
    assert.equal((calls[0]?.[2] as { analytics_storage: string }).analytics_storage, "denied");
});

test("tel ve WhatsApp adresleri doğru olaya gider", async () => {
    const gtag = await import("./gtag");
    assert.equal(gtag.classifyContactHref("tel:+905071651315"), "phone_click");
    assert.equal(gtag.classifyContactHref("https://wa.me/905071651315?text=Merhaba"), "whatsapp_click");
    assert.equal(gtag.classifyContactHref("https://wa.me/905551112233"), null);
});

test("route değişiminde ikinci page_view gider", async () => {
    const { store, calls, windowValue } = installDom("https://www.veralteneketicaret.com/");
    store.set("cookie-consent", "accepted");
    const gtag = await import(`./gtag?case=route-${Date.now()}`);
    gtag.trackPageView();
    windowValue.location.pathname = "/kvkk";
    windowValue.location.href = "https://www.veralteneketicaret.com/kvkk";
    gtag.trackPageView();
    const views = calls.filter((call) => call[1] === "page_view");
    assert.equal(views.length, 2);
    assert.equal((views[1][2] as { page_path: string }).page_path, "/kvkk");
});
