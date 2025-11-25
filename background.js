
let lastActiveTabId = -1;

chrome.tabs.onActivated.addListener((activeInfo) => {
    const newTabId = activeInfo.tabId;

   
    if (newTabId !== lastActiveTabId) {
        lastActiveTabId = newTabId;

        chrome.tabs.get(newTabId, (tab) => {
        
            if (tab && tab.url && !tab.url.startsWith('chrome://')) {
               
                chrome.tabs.query({}, (tabs) => {
                    tabs.forEach(t => {
                        if (t.id !== newTabId && !t.url.startsWith('chrome://')) {
                             chrome.tabs.sendMessage(t.id, { action: "closePopup" }).catch(() => {});
                        }
                    });
                });

               
                chrome.scripting.insertCSS({
                    target: { tabId: newTabId },
                    files: ["content.css"]
                }).then(() => {
                   
                    chrome.scripting.executeScript({
                        target: { tabId: newTabId },
                        files: ["content.js"]
                    }).catch(err => {
                        console.error("Falha ao injetar script:", err);
                    });
                }).catch(err => {
                    console.error("Falha ao injetar CSS:", err);
                });
            }
        });
    }
});