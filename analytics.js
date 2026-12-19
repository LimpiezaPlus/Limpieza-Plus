(() => {
    const id = "G-C30Q0QG190";
    const key = "lp_analytics_consent";
    const banner = document.getElementById("analytics-banner");
    let choice = null;
    try { choice = localStorage.getItem(key); } catch {}
    let loaded = false;
    function start() {
        window["ga-disable-" + id] = false;
        if (loaded) return;
        loaded = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag("js", new Date());
        window.gtag("config", id, {
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: location.origin + location.pathname,
            page_referrer: (() => { try { return document.referrer ? new URL(document.referrer).origin + "/" : ""; } catch { return ""; } })(),
            cookie_path: "/Limpieza-Plus/"
        });
        const script = document.createElement("script");
        script.async = true;
        script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
        document.head.appendChild(script);
    }
    function setChoice(value) {
        choice = value;
        try { localStorage.setItem(key, value); } catch {}
        banner.hidden = true;
        if (value === "yes") start();
        else {
            window["ga-disable-" + id] = true;
            for (const item of document.cookie.split(";")) {
                const name = item.split("=")[0].trim();
                if (/^_ga(?:_|$)/.test(name)) {
                    for (const path of ["/", "/Limpieza-Plus/"]) {
                        document.cookie = name + "=; Max-Age=0; path=" + path;
                        document.cookie = name + "=; Max-Age=0; path=" + path + "; domain=" + location.hostname;
                    }
                }
            }
        }
    }
    window.lpTrack = function (event) {
        if (choice === "yes" && typeof window.gtag === "function") window.gtag("event", event);
    };
    document.getElementById("analytics-accept").addEventListener("click", () => setChoice("yes"));
    document.getElementById("analytics-reject").addEventListener("click", () => setChoice("no"));
    document.getElementById("analytics-settings").addEventListener("click", () => { banner.hidden = false; document.getElementById("analytics-accept").focus(); });
    document.addEventListener("click", event => {
        const a = event.target.closest("a[href]");
        if (!a) return;
        const href = a.getAttribute("href");
        if (a.dataset.event === "job_application_click") window.lpTrack("job_application_click");
        else if (a.dataset.event === "email_click") window.lpTrack("email_click");
        else if (href.startsWith("https://wa.me/")) window.lpTrack("whatsapp_click");
        else if (href.startsWith("tel:")) window.lpTrack("phone_click");
        else if (href.startsWith("mailto:")) window.lpTrack(a.closest("#empleo") ? "job_application_click" : "email_click");
    });
    if (choice === "yes") start();
    else if (choice !== "no") banner.hidden = false;
})();

