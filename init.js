// 页面初始化脚本
document.addEventListener('DOMContentLoaded', () => {
    // 渲染所有图标
    renderAllIcons();
    
    // 初始化工具提示
    initTooltips();
});

function renderAllIcons() {
    // 渲染工具按钮图标
    document.querySelectorAll('.tool-btn[onclick*="setTool(\'pen\')"]').forEach(btn => {
        btn.innerHTML = renderIcon('pen');
    });
    document.querySelectorAll('.tool-btn[onclick*="setTool(\'eraser\')"]').forEach(btn => {
        btn.innerHTML = renderIcon('eraser');
    });
    document.querySelectorAll('.tool-btn[onclick*="setTool(\'bucket\')"]').forEach(btn => {
        btn.innerHTML = renderIcon('bucket');
    });
    document.querySelectorAll('.tool-btn[onclick*="setTool(\'picker\')"]').forEach(btn => {
        btn.innerHTML = renderIcon('picker');
    });
    document.querySelectorAll('.tool-btn[onclick*="undo()"]').forEach(btn => {
        btn.innerHTML = renderIcon('undo');
    });
    document.querySelectorAll('.tool-btn[onclick*="clear()"]').forEach(btn => {
        btn.innerHTML = renderIcon('clear');
    });
    
    // 渲染面板按钮图标
    document.getElementById('colorBtn').innerHTML = renderIcon('color');
    document.getElementById('nameBtn').innerHTML = renderIcon('label');
    document.getElementById('libraryBtn').innerHTML = renderIcon('library');
    document.getElementById('imageBtn').innerHTML = renderIcon('image');
    document.getElementById('settingsBtn').innerHTML = renderIcon('settings');
    document.getElementById('themeBtn').innerHTML = renderIcon('themeDark');
    document.getElementById('exportBtn').innerHTML = renderIcon('export');
    
    // 渲染关闭按钮图标
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.innerHTML = renderIcon('close');
    });
    
    // 渲染按钮中的图标
    function renderButtonIcon(buttonId, iconName) {
        const btn = document.getElementById(buttonId);
        if (btn) {
            let icon = btn.querySelector('.btn-icon');
            if (!icon) {
                icon = document.createElement('span');
                icon.className = 'btn-icon';
                btn.insertBefore(icon, btn.firstChild);
            }
            icon.innerHTML = renderIcon(iconName);
        }
    }
    
    function renderButtonIconBySelector(selector, iconName) {
        const btn = document.querySelector(selector);
        if (btn) {
            let icon = btn.querySelector('.btn-icon');
            if (!icon) {
                icon = document.createElement('span');
                icon.className = 'btn-icon';
                btn.insertBefore(icon, btn.firstChild);
            }
            icon.innerHTML = renderIcon(iconName);
        }
    }
    
    // 渲染所有按钮图标
    renderButtonIcon('setColorNameBtn', 'check');
    renderButtonIcon('clearColorNameBtn', 'x');
    renderButtonIcon('addLibraryBtn', 'add');
    renderButtonIcon('exportCurrentBtn', 'exportCurrent');
    renderButtonIcon('exportAllBtn', 'exportAll');
    renderButtonIconBySelector('button[onclick*="importLibraryFile"]', 'import');
    renderButtonIconBySelector('button[onclick*="download()"]', 'download');
    
    // 渲染缩放按钮图标
    renderButtonIcon('zoomInBtn', 'zoomIn');
    renderButtonIcon('zoomOutBtn', 'zoomOut');
    renderButtonIcon('zoomResetBtn', 'zoomReset');
    
    // 渲染画布尺寸控制按钮图标
    renderButtonIcon('canvasSizeDecrease', 'decrease');
    renderButtonIcon('canvasSizeIncrease', 'increase');
}

function initTooltips() {
    document.querySelectorAll('[data-tooltip]').forEach(element => {
        const tooltip = document.createElement('span');
        tooltip.className = 'tooltip';
        tooltip.textContent = element.dataset.tooltip;
        element.appendChild(tooltip);
    });
}
