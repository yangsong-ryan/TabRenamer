// 保存当前标签页ID
let currentTabId = null;

// 监听来自popup的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'renameTab') {
    setCustomTitle(request.newName);
    sendResponse({ success: true });
  }
  return true;
});

// 设置自定义标题
function setCustomTitle(newTitle) {
  document.title = newTitle;
  
  // 使用MutationObserver防止网站JavaScript改变标题
  startTitleObserver(newTitle);
}

// MutationObserver相关
let titleObserver = null;

function startTitleObserver(targetTitle) {
  // 先停止之前的observer
  stopTitleObserver();
  
  // 创建新的observer来监控标题变化
  titleObserver = new MutationObserver((mutations) => {
    if (document.title !== targetTitle) {
      document.title = targetTitle;
    }
  });
  
  // 监控<title>元素的变化
  const titleElement = document.querySelector('title');
  if (titleElement) {
    titleObserver.observe(titleElement, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }
  
  // 同时监控<head>以防title元素被替换
  const headElement = document.querySelector('head');
  if (headElement) {
    titleObserver.observe(headElement, {
      childList: true,
      subtree: true
    });
  }
}

function stopTitleObserver() {
  if (titleObserver) {
    titleObserver.disconnect();
    titleObserver = null;
  }
}

// 页面加载时检查是否有保存的自定义标题
async function checkSavedTitle() {
  try {
    // 首先获取当前标签页ID
    const tabIdResponse = await chrome.runtime.sendMessage({
      action: 'getTabId'
    });
    
    currentTabId = tabIdResponse?.tabId;
    
    if (!currentTabId) {
      console.error('Tab Renamer: 无法获取标签页ID');
      return;
    }
    
    // 通过 background script 获取存储的数据
    const response = await chrome.runtime.sendMessage({
      action: 'getCustomTitle',
      tabId: currentTabId
    });
    
    const customName = response?.customName;
    
    if (customName) {
      // 等待页面标题加载完成后再设置自定义标题
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
          setCustomTitle(customName);
        });
      } else {
        setCustomTitle(customName);
      }
    }
  } catch (error) {
    console.error('Tab Renamer: 检查保存的标题失败', error);
  }
}

// 初始化
checkSavedTitle();
