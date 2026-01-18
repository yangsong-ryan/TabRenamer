// 获取DOM元素
const tabNameInput = document.getElementById('tabName');
const renameBtn = document.getElementById('renameBtn');

// 获取当前标签页
async function getCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

// 页面加载时获取当前标签页的自定义名称（如果有）
async function loadCurrentTabName() {
  try {
    const tab = await getCurrentTab();
    const tabKey = `tab_${tab.id}`;
    
    // 从storage获取当前标签页的自定义名称
    const result = await chrome.storage.session.get(tabKey);
    const customName = result[tabKey];
    
    if (customName) {
      tabNameInput.value = customName;
      tabNameInput.placeholder = customName;
    } else {
      tabNameInput.placeholder = tab.title || '输入新的标签名称';
    }
  } catch (error) {
    console.error('加载标签名称失败:', error);
  }
}

// 重命名标签页
async function renameTab() {
  const newName = tabNameInput.value.trim();
  
  if (!newName) {
    tabNameInput.focus();
    return;
  }
  
  try {
    const tab = await getCurrentTab();
    const tabKey = `tab_${tab.id}`;
    
    // 保存自定义名称到session storage（基于tabId）
    await chrome.storage.session.set({ [tabKey]: newName });
    
    // 发送消息到content script来修改标题
    await chrome.tabs.sendMessage(tab.id, {
      action: 'renameTab',
      newName: newName
    });
    
    // 关闭弹窗
    window.close();
  } catch (error) {
    console.error('重命名失败:', error);
  }
}

// 绑定事件
renameBtn.addEventListener('click', renameTab);

// 回车键触发重命名
tabNameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    renameTab();
  }
});

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', loadCurrentTabName);
