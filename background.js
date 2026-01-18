// 监听来自content script和popup的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getCustomTitle') {
    // 获取指定tabId的自定义标题
    const tabKey = `tab_${request.tabId}`;
    chrome.storage.session.get(tabKey).then(result => {
      sendResponse({ customName: result[tabKey] || null });
    });
    return true; // 保持消息通道开放以进行异步响应
  }

  if (request.action === 'getTabId') {
    // 返回发送消息的标签页ID
    sendResponse({ tabId: sender.tab?.id || null });
    return true;
  }
});

// 监听标签页关闭事件，清除对应的存储数据
chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
  const tabKey = `tab_${tabId}`;
  chrome.storage.session.remove(tabKey).then(() => {
    console.log(`Tab Renamer: 已清除标签页 ${tabId} 的自定义标题`);
  });
});

// 扩展安装或更新时的处理
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('Tab Renamer 扩展已安装');
  } else if (details.reason === 'update') {
    console.log('Tab Renamer 扩展已更新');
  }
});
