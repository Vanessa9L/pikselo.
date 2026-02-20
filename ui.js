// UI交互管理模块
class UIManager {
    constructor() {
        this.activeModals = new Set();
        this.init();
    }

    init() {
        this.setupTooltips();
        this.setupKeyboardShortcuts();
        this.setupModalHandlers();
        this.applyTheme();
    }

    // 应用主题
    async applyTheme() {
        try {
            const response = await fetch('theme.json');
            const data = await response.json();
            const theme = data.theme;
            const root = document.documentElement;

            // 应用颜色
            Object.entries(theme.colors).forEach(([key, value]) => {
                root.style.setProperty(`--color-${key}`, value);
            });

            // 应用阴影
            Object.entries(theme.shadows).forEach(([key, value]) => {
                root.style.setProperty(`--shadow-${key}`, value);
            });

            // 应用间距
            Object.entries(theme.spacing).forEach(([key, value]) => {
                root.style.setProperty(`--spacing-${key}`, value);
            });

            // 应用圆角
            Object.entries(theme.borderRadius).forEach(([key, value]) => {
                root.style.setProperty(`--radius-${key}`, value);
            });

            // 应用过渡
            Object.entries(theme.transitions).forEach(([key, value]) => {
                root.style.setProperty(`--transition-${key}`, value);
            });
        } catch (error) {
            console.warn('Failed to load theme:', error);
        }
    }

    // 设置工具提示
    setupTooltips() {
        document.querySelectorAll('[data-tooltip]').forEach(element => {
            element.addEventListener('mouseenter', (e) => {
                this.showTooltip(e.target, e.target.dataset.tooltip);
            });
            element.addEventListener('mouseleave', () => {
                this.hideTooltip();
            });
        });
    }

    showTooltip(element, text) {
        const tooltip = document.createElement('div');
        tooltip.className = 'ui-tooltip';
        tooltip.textContent = text;
        document.body.appendChild(tooltip);

        const rect = element.getBoundingClientRect();
        tooltip.style.left = `${rect.left + rect.width / 2}px`;
        tooltip.style.top = `${rect.top - 8}px`;
        tooltip.style.transform = 'translate(-50%, -100%)';

        requestAnimationFrame(() => {
            tooltip.classList.add('visible');
        });
    }

    hideTooltip() {
        const tooltip = document.querySelector('.ui-tooltip');
        if (tooltip) {
            tooltip.classList.remove('visible');
            setTimeout(() => tooltip.remove(), 200);
        }
    }

    // 设置键盘快捷键
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // ESC关闭所有弹窗
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });
    }

    // 设置弹窗处理器
    setupModalHandlers() {
        document.querySelectorAll('.modal-overlay').forEach(overlay => {
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    this.closeModal(overlay.id);
                }
            });
        });
    }

    // 打开弹窗
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            this.activeModals.add(modalId);
            document.body.style.overflow = 'hidden';
            
            // 添加动画
            const card = modal.querySelector('.modal-card');
            if (card) {
                card.style.animation = 'modalSlideIn 0.3s ease-out';
            }
        }
    }

    // 关闭弹窗
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            const card = modal.querySelector('.modal-card');
            if (card) {
                card.style.animation = 'modalSlideOut 0.2s ease-in';
            }
            
            setTimeout(() => {
                modal.classList.remove('active');
                this.activeModals.delete(modalId);
                
                if (this.activeModals.size === 0) {
                    document.body.style.overflow = '';
                }
            }, 200);
        }
    }

    // 关闭所有弹窗
    closeAllModals() {
        this.activeModals.forEach(modalId => {
            this.closeModal(modalId);
        });
    }

    // 显示通知
    showNotification(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `ui-notification ui-notification-${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        requestAnimationFrame(() => {
            notification.classList.add('visible');
        });

        setTimeout(() => {
            notification.classList.remove('visible');
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }

    // 按钮加载状态
    setButtonLoading(button, loading = true) {
        if (loading) {
            button.dataset.originalText = button.textContent;
            button.disabled = true;
            button.innerHTML = '<span class="spinner"></span>';
        } else {
            button.disabled = false;
            button.textContent = button.dataset.originalText || '';
        }
    }
}

// 全局UI管理器实例
const uiManager = new UIManager();

// 导出函数供全局使用
function openModal(modalId) {
    uiManager.openModal(modalId);
}

function closeModal(modalId) {
    uiManager.closeModal(modalId);
}
