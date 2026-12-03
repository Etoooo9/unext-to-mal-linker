(function() {
    'use strict';

    const BTN_ID = "mal-search-btn";
    const TITLE_SELECTOR = 'h1[data-testid="videoStageMain-title-text"]';

    function createMalButton() {
        if (document.getElementById(BTN_ID)) return;

        const malButton = document.createElement("button");
        malButton.id = BTN_ID;
        malButton.innerText = "MAL作品ページで更新";

        malButton.style.position = "fixed";
        malButton.style.bottom = "30px";
        malButton.style.right = "30px";
        malButton.style.padding = "12px 24px";
        malButton.style.backgroundColor = "#2e51a2";
        malButton.style.color = "#ffffff";
        malButton.style.border = "2px solid #ffffff";
        malButton.style.borderRadius = "30px";
        malButton.style.cursor = "pointer";
        malButton.style.zIndex = "999999";
        malButton.style.boxShadow = "0 4px 15px rgba(0,0,0,0.4)";
        malButton.style.fontWeight = "bold";
        malButton.style.transition = "all 0.3s ease";

        malButton.onmouseover = () => {
            malButton.style.backgroundColor = "#ffffff";
            malButton.style.color = "#2e51a2";
            malButton.style.borderColor = "#2e51a2";
        };
        malButton.onmouseout = () => {
            malButton.style.backgroundColor = "#2e51a2";
            malButton.style.color = "#ffffff";
            malButton.style.borderColor = "#ffffff";
        };

        malButton.addEventListener("click", async () => {
            const el = document.querySelector(TITLE_SELECTOR);
            const rawTitle = el ? el.innerText : "";

            if (!rawTitle) {
                alert("タイトルが見つかりませんでした！");
                return;
            }

            const cleanTitle = rawTitle.replace(/[（(【［\[<].*?[）)】］\]>]/g, "").trim();
            const searchUrl = `https://myanimelist.net/search/all?q=${encodeURIComponent(cleanTitle)}`;

            const originalText = malButton.innerText;
            malButton.innerText = "連動中...";
            malButton.disabled = true;

            try {
                const apiUrl = `https://jikan.lucashdo.com/v1/anime?q=${encodeURIComponent(cleanTitle)}`;
                const response = await fetch(apiUrl);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);

                const data = await response.json();

                if (data.data && data.data.length > 0 && data.data[0].malId) {
                    const malId = data.data[0].malId;
                    window.open(`https://myanimelist.net/anime/${malId}`, "_blank");
                } else {
                    window.open(searchUrl, "_blank");
                }
            } catch (error) {
                console.error("APIエラー:", error);
                window.open(searchUrl, "_blank");
            } finally {
                malButton.innerText = originalText;
                malButton.disabled = false;
            }
        });

        document.body.appendChild(malButton);
    }

    // SPA監視：タイトル要素があるページだけボタンを表示し、別画面に移ったら消す
    setInterval(() => {
        const hasTitle = Boolean(document.querySelector(TITLE_SELECTOR));
        const existingBtn = document.getElementById(BTN_ID);

        if (hasTitle && !existingBtn) {
            createMalButton();
        } else if (!hasTitle && existingBtn) {
            existingBtn.remove();
        }
    }, 500);
})();