// ==================== 数据存储 ====================
const DataStore = {
    // 物料数据
    materials: [
        { id: 1, name: '阿拉比卡咖啡豆', category: 'coffee', stock: 50, unit: 'kg', price: 120, threshold: 20, updatedAt: '2024-01-15' },
        { id: 2, name: '罗布斯塔咖啡豆', category: 'coffee', stock: 30, unit: 'kg', price: 80, threshold: 15, updatedAt: '2024-01-15' },
        { id: 3, name: '全脂牛奶', category: 'milk', stock: 100, unit: '瓶', price: 8, threshold: 30, updatedAt: '2024-01-15' },
        { id: 4, name: '淡奶油', category: 'milk', stock: 20, unit: '盒', price: 25, threshold: 10, updatedAt: '2024-01-15' },
        { id: 5, name: '香草糖浆', category: 'syrup', stock: 15, unit: '瓶', price: 35, threshold: 5, updatedAt: '2024-01-15' },
        { id: 6, name: '焦糖糖浆', category: 'syrup', stock: 8, unit: '瓶', price: 35, threshold: 5, updatedAt: '2024-01-15' },
        { id: 7, name: '纸杯(大)', category: 'cup', stock: 500, unit: '个', price: 0.5, threshold: 100, updatedAt: '2024-01-15' },
        { id: 8, name: '纸杯(中)', category: 'cup', stock: 200, unit: '个', price: 0.4, threshold: 100, updatedAt: '2024-01-15' },
        { id: 9, name: '吸管', category: 'other', stock: 1000, unit: '根', price: 0.1, threshold: 200, updatedAt: '2024-01-15' },
        { id: 10, name: '搅拌棒', category: 'other', stock: 50, unit: '包', price: 5, threshold: 20, updatedAt: '2024-01-15' }
    ],

    // 营收数据
    revenues: [
        { id: 1, type: 'income', category: 'sales', amount: 2580, datetime: '2024-01-15 09:00', description: '早间销售收入', operator: '张三' },
        { id: 2, type: 'income', category: 'sales', amount: 3200, datetime: '2024-01-15 14:00', description: '午间销售收入', operator: '李四' },
        { id: 3, type: 'expense', category: 'purchase', amount: 1500, datetime: '2024-01-15 10:00', description: '采购咖啡豆', operator: '张三' },
        { id: 4, type: 'expense', category: 'purchase', amount: 800, datetime: '2024-01-15 11:00', description: '采购牛奶', operator: '张三' },
        { id: 5, type: 'income', category: 'sales', amount: 1800, datetime: '2024-01-15 19:00', description: '晚间销售收入', operator: '王五' },
        { id: 6, type: 'expense', category: 'rent', amount: 5000, datetime: '2024-01-01 00:00', description: '1月份房租', operator: '管理员' },
        { id: 7, type: 'expense', category: 'salary', amount: 12000, datetime: '2024-01-05 00:00', description: '12月份工资', operator: '管理员' }
    ],

    // 员工数据
    staff: [
        { id: 1, name: '张三', position: 'manager', phone: '13800138001', joinDate: '2022-03-01', salary: 8000, status: 'active' },
        { id: 2, name: '李四', position: 'barista', phone: '13800138002', joinDate: '2022-06-15', salary: 5500, status: 'active' },
        { id: 3, name: '王五', position: 'barista', phone: '13800138003', joinDate: '2023-01-10', salary: 5000, status: 'active' },
        { id: 4, name: '赵六', position: 'cashier', phone: '13800138004', joinDate: '2023-03-20', salary: 4500, status: 'active' },
        { id: 5, name: '钱七', position: 'waiter', phone: '13800138005', joinDate: '2023-06-01', salary: 4000, status: 'leave' },
        { id: 6, name: '孙八', position: 'waiter', phone: '13800138006', joinDate: '2023-08-15', salary: 4000, status: 'active' }
    ],

    // 排班数据
    schedules: [
        { staffId: 1, day: 1, shift: '早班' },
        { staffId: 2, day: 1, shift: '早班' },
        { staffId: 3, day: 1, shift: '晚班' },
        { staffId: 4, day: 1, shift: '全天' },
        { staffId: 1, day: 2, shift: '晚班' },
        { staffId: 2, day: 2, shift: '早班' },
        { staffId: 3, day: 2, shift: '早班' },
        { staffId: 5, day: 3, shift: '早班' },
        { staffId: 6, day: 3, shift: '晚班' }
    ],

    // 考勤数据
    attendance: [
        { staffId: 1, date: '2024-01-15', checkIn: '08:55', checkOut: '18:05', status: 'normal' },
        { staffId: 2, date: '2024-01-15', checkIn: '08:58', checkOut: '17:00', status: 'normal' },
        { staffId: 3, date: '2024-01-15', checkIn: '13:55', checkOut: '22:00', status: 'normal' },
        { staffId: 4, date: '2024-01-15', checkIn: '09:02', checkOut: '18:00', status: 'late' },
        { staffId: 1, date: '2024-01-14', checkIn: '08:50', checkOut: '22:10', status: 'normal' },
        { staffId: 2, date: '2024-01-14', checkIn: '08:45', checkOut: '17:00', status: 'normal' }
    ],

    // 热销产品
    topProducts: [
        { name: '美式咖啡', sales: 156 },
        { name: '拿铁', sales: 142 },
        { name: '卡布奇诺', sales: 98 },
        { name: '摩卡', sales: 76 },
        { name: '焦糖玛奇朵', sales: 65 }
    ],

    // 近7日营收
    weeklyRevenue: [
        { day: '周一', amount: 5800 },
        { day: '周二', amount: 6200 },
        { day: '周三', amount: 5500 },
        { day: '周四', amount: 7100 },
        { day: '周五', amount: 8500 },
        { day: '周六', amount: 9800 },
        { day: '周日', amount: 7580 }
    ]
};

// ==================== 工具函数 ====================
const Utils = {
    // 格式化金额
    formatMoney(amount) {
        return '¥' + parseFloat(amount).toFixed(2);
    },

    // 格式化日期
    formatDate(date) {
        const d = new Date(date);
        return d.toLocaleDateString('zh-CN');
    },

    // 获取当前日期时间
    getCurrentDateTime() {
        const now = new Date();
        return now.toLocaleString('zh-CN');
    },

    // 获取物料类别名称
    getCategoryName(category) {
        const map = {
            'coffee': '咖啡豆',
            'milk': '奶制品',
            'syrup': '糖浆',
            'cup': '杯具',
            'other': '其他'
        };
        return map[category] || category;
    },

    // 获取职位名称
    getPositionName(position) {
        const map = {
            'manager': '店长',
            'barista': '咖啡师',
            'cashier': '收银员',
            'waiter': '服务员'
        };
        return map[position] || position;
    },

    // 获取营收类别名称
    getRevenueCategoryName(category) {
        const map = {
            'sales': '销售收入',
            'purchase': '采购支出',
            'salary': '工资支出',
            'rent': '房租水电',
            'other': '其他'
        };
        return map[category] || category;
    },

    // 获取库存状态
    getStockStatus(item) {
        if (item.stock === 0) return { text: '缺货', class: 'status-out' };
        if (item.stock <= item.threshold) return { text: '库存不足', class: 'status-low' };
        return { text: '正常', class: 'status-normal' };
    },

    // 获取员工状态
    getStaffStatus(status) {
        const map = {
            'active': { text: '在职', class: 'status-active' },
            'leave': { text: '休假', class: 'status-leave' },
            'resigned': { text: '离职', class: 'status-resigned' }
        };
        return map[status] || { text: status, class: '' };
    },

    // 计算工作时长
    calculateWorkHours(checkIn, checkOut) {
        const [inH, inM] = checkIn.split(':').map(Number);
        const [outH, outM] = checkOut.split(':').map(Number);
        const inMinutes = inH * 60 + inM;
        const outMinutes = outH * 60 + outM;
        const diff = outMinutes - inMinutes;
        const hours = Math.floor(diff / 60);
        const minutes = diff % 60;
        return `${hours}小时${minutes}分钟`;
    },

    // 生成唯一ID
    generateId() {
        return Date.now() + Math.random().toString(36).substr(2, 9);
    }
};

// ==================== 页面导航 ====================
const Navigation = {
    init() {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.dataset.page;
                this.switchPage(page);
            });
        });
    },

    switchPage(pageName) {
        // 更新导航状态
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === pageName);
        });

        // 更新页面显示
        document.querySelectorAll('.page').forEach(page => {
            page.classList.toggle('active', page.id === `${pageName}-page`);
        });

        // 更新页面标题
        const titles = {
            'dashboard': '数据概览',
            'materials': '物料管理',
            'revenue': '营收管理',
            'staff': '人员管理'
        };
        document.getElementById('currentPageTitle').textContent = titles[pageName];

        // 刷新页面数据
        if (pageName === 'dashboard') Dashboard.refresh();
        if (pageName === 'materials') Materials.refresh();
        if (pageName === 'revenue') Revenue.refresh();
        if (pageName === 'staff') Staff.refresh();
    }
};

// ==================== 数据概览模块 ====================
const Dashboard = {
    refresh() {
        this.updateStats();
        this.renderRevenueChart();
        this.renderTopProducts();
    },

    updateStats() {
        // 计算今日营收
        const today = new Date().toISOString().split('T')[0];
        const todayRevenue = DataStore.revenues
            .filter(r => r.datetime.startsWith(today) && r.type === 'income')
            .reduce((sum, r) => sum + r.amount, 0);
        document.getElementById('todayRevenue').textContent = Utils.formatMoney(todayRevenue);

        // 今日订单数（模拟）
        document.getElementById('todayOrders').textContent = Math.floor(Math.random() * 50 + 80);

        // 库存预警数量
        const lowStock = DataStore.materials.filter(m => m.stock <= m.threshold).length;
        document.getElementById('lowStock').textContent = lowStock;

        // 今日在岗人数
        const activeStaff = DataStore.staff.filter(s => s.status === 'active').length;
        document.getElementById('todayStaff').textContent = activeStaff;
    },

    renderRevenueChart() {
        const container = document.getElementById('revenueChart');
        const maxAmount = Math.max(...DataStore.weeklyRevenue.map(r => r.amount));

        container.innerHTML = DataStore.weeklyRevenue.map(item => {
            const height = (item.amount / maxAmount) * 200;
            return `
                <div class="bar" style="height: ${height}px">
                    <span class="bar-value">${(item.amount / 1000).toFixed(1)}k</span>
                    <span class="bar-label">${item.day}</span>
                </div>
            `;
        }).join('');
    },

    renderTopProducts() {
        const container = document.getElementById('topProducts');
        container.innerHTML = `
            <ul class="top-products-list">
                ${DataStore.topProducts.map((product, index) => `
                    <li>
                        <div style="display: flex; align-items: center;">
                            <span class="product-rank">${index + 1}</span>
                            <span class="product-name">${product.name}</span>
                        </div>
                        <span class="product-sales">${product.sales} 杯</span>
                    </li>
                `).join('')}
            </ul>
        `;
    }
};

// ==================== 物料管理模块 ====================
const Materials = {
    refresh() {
        this.renderTable(DataStore.materials);
        this.bindEvents();
    },

    bindEvents() {
        document.getElementById('materialSearch').addEventListener('input', () => this.filterMaterials());
        document.getElementById('materialCategory').addEventListener('change', () => this.filterMaterials());
        document.getElementById('stockStatus').addEventListener('change', () => this.filterMaterials());

        document.getElementById('materialForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveMaterial();
        });
    },

    filterMaterials() {
        const search = document.getElementById('materialSearch').value.toLowerCase();
        const category = document.getElementById('materialCategory').value;
        const status = document.getElementById('stockStatus').value;

        let filtered = DataStore.materials.filter(item => {
            const matchSearch = item.name.toLowerCase().includes(search);
            const matchCategory = !category || item.category === category;
            let matchStatus = true;
            if (status === 'normal') matchStatus = item.stock > item.threshold;
            if (status === 'low') matchStatus = item.stock > 0 && item.stock <= item.threshold;
            if (status === 'out') matchStatus = item.stock === 0;
            return matchSearch && matchCategory && matchStatus;
        });

        this.renderTable(filtered);
    },

    renderTable(data) {
        const tbody = document.getElementById('materialsBody');
        tbody.innerHTML = data.map(item => {
            const status = Utils.getStockStatus(item);
            return `
                <tr>
                    <td>${item.name}</td>
                    <td>${Utils.getCategoryName(item.category)}</td>
                    <td>${item.stock}</td>
                    <td>${item.unit}</td>
                    <td>${Utils.formatMoney(item.price)}</td>
                    <td><span class="status ${status.class}">${status.text}</span></td>
                    <td>${item.updatedAt}</td>
                    <td>
                        <div class="action-btns">
                            <button class="btn btn-sm btn-secondary" onclick="Materials.editMaterial(${item.id})">编辑</button>
                            <button class="btn btn-sm btn-danger" onclick="Materials.deleteMaterial(${item.id})">删除</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    },

    openModal(isEdit = false) {
        document.getElementById('materialModal').classList.add('active');
        document.getElementById('materialModalTitle').textContent = isEdit ? '编辑物料' : '添加物料';
        if (!isEdit) {
            document.getElementById('materialForm').reset();
            document.getElementById('materialId').value = '';
        }
    },

    closeModal() {
        document.getElementById('materialModal').classList.remove('active');
    },

    editMaterial(id) {
        const item = DataStore.materials.find(m => m.id === id);
        if (item) {
            document.getElementById('materialId').value = item.id;
            document.getElementById('materialName').value = item.name;
            document.getElementById('materialCat').value = item.category;
            document.getElementById('materialUnit').value = item.unit;
            document.getElementById('materialStock').value = item.stock;
            document.getElementById('materialPrice').value = item.price;
            document.getElementById('materialThreshold').value = item.threshold;
            this.openModal(true);
        }
    },

    saveMaterial() {
        const id = document.getElementById('materialId').value;
        const data = {
            name: document.getElementById('materialName').value,
            category: document.getElementById('materialCat').value,
            unit: document.getElementById('materialUnit').value,
            stock: parseFloat(document.getElementById('materialStock').value),
            price: parseFloat(document.getElementById('materialPrice').value),
            threshold: parseFloat(document.getElementById('materialThreshold').value) || 0,
            updatedAt: new Date().toISOString().split('T')[0]
        };

        if (id) {
            const index = DataStore.materials.findIndex(m => m.id == id);
            if (index > -1) {
                DataStore.materials[index] = { ...DataStore.materials[index], ...data };
            }
        } else {
            data.id = Utils.generateId();
            DataStore.materials.push(data);
        }

        this.closeModal();
        this.refresh();
    },

    deleteMaterial(id) {
        if (confirm('确定要删除这个物料吗？')) {
            DataStore.materials = DataStore.materials.filter(m => m.id !== id);
            this.refresh();
        }
    }
};

// ==================== 营收管理模块 ====================
const Revenue = {
    refresh() {
        this.updateSummary();
        this.renderTable(DataStore.revenues);
        this.bindEvents();
    },

    bindEvents() {
        document.getElementById('revenueDate').addEventListener('change', () => this.filterRevenues());
        document.getElementById('revenueType').addEventListener('change', () => this.filterRevenues());
        document.getElementById('revenueCategory').addEventListener('change', () => this.filterRevenues());

        document.getElementById('revenueForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveRevenue();
        });
    },

    updateSummary() {
        const today = new Date().toISOString().split('T')[0];
        const todayRecords = DataStore.revenues.filter(r => r.datetime.startsWith(today));

        const income = todayRecords.filter(r => r.type === 'income').reduce((sum, r) => sum + r.amount, 0);
        const expense = todayRecords.filter(r => r.type === 'expense').reduce((sum, r) => sum + r.amount, 0);

        document.getElementById('todayIncome').textContent = Utils.formatMoney(income);
        document.getElementById('todayExpense').textContent = Utils.formatMoney(expense);
        document.getElementById('todayProfit').textContent = Utils.formatMoney(income - expense);
    },

    filterRevenues() {
        const date = document.getElementById('revenueDate').value;
        const type = document.getElementById('revenueType').value;
        const category = document.getElementById('revenueCategory').value;

        let filtered = DataStore.revenues.filter(item => {
            const matchDate = !date || item.datetime.startsWith(date);
            const matchType = !type || item.type === type;
            const matchCategory = !category || item.category === category;
            return matchDate && matchType && matchCategory;
        });

        this.renderTable(filtered);
    },

    renderTable(data) {
        const tbody = document.getElementById('revenueBody');
        tbody.innerHTML = data.map(item => `
            <tr>
                <td>${item.datetime}</td>
                <td><span class="status ${item.type === 'income' ? 'type-income' : 'type-expense'}">${item.type === 'income' ? '收入' : '支出'}</span></td>
                <td>${Utils.getRevenueCategoryName(item.category)}</td>
                <td style="color: ${item.type === 'income' ? 'var(--success-color)' : 'var(--danger-color)'}; font-weight: 600;">
                    ${item.type === 'income' ? '+' : '-'}${Utils.formatMoney(item.amount)}
                </td>
                <td>${item.description}</td>
                <td>${item.operator}</td>
                <td>
                    <div class="action-btns">
                        <button class="btn btn-sm btn-secondary" onclick="Revenue.editRevenue(${item.id})">编辑</button>
                        <button class="btn btn-sm btn-danger" onclick="Revenue.deleteRevenue(${item.id})">删除</button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    openModal(isEdit = false) {
        document.getElementById('revenueModal').classList.add('active');
        document.getElementById('revenueModalTitle').textContent = isEdit ? '编辑营收记录' : '添加营收记录';
        if (!isEdit) {
            document.getElementById('revenueForm').reset();
            document.getElementById('revenueId').value = '';
            const now = new Date();
            now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
            document.getElementById('revDateTime').value = now.toISOString().slice(0, 16);
        }
    },

    closeModal() {
        document.getElementById('revenueModal').classList.remove('active');
    },

    editRevenue(id) {
        const item = DataStore.revenues.find(r => r.id === id);
        if (item) {
            document.getElementById('revenueId').value = item.id;
            document.getElementById('revType').value = item.type;
            document.getElementById('revCategory').value = item.category;
            document.getElementById('revAmount').value = item.amount;
            document.getElementById('revDateTime').value = item.datetime.replace(' ', 'T');
            document.getElementById('revDescription').value = item.description;
            this.openModal(true);
        }
    },

    saveRevenue() {
        const id = document.getElementById('revenueId').value;
        const datetime = document.getElementById('revDateTime').value.replace('T', ' ');
        const data = {
            type: document.getElementById('revType').value,
            category: document.getElementById('revCategory').value,
            amount: parseFloat(document.getElementById('revAmount').value),
            datetime: datetime,
            description: document.getElementById('revDescription').value,
            operator: '管理员'
        };

        if (id) {
            const index = DataStore.revenues.findIndex(r => r.id == id);
            if (index > -1) {
                DataStore.revenues[index] = { ...DataStore.revenues[index], ...data };
            }
        } else {
            data.id = Utils.generateId();
            DataStore.revenues.unshift(data);
        }

        this.closeModal();
        this.refresh();
        Dashboard.refresh();
    },

    deleteRevenue(id) {
        if (confirm('确定要删除这条记录吗？')) {
            DataStore.revenues = DataStore.revenues.filter(r => r.id !== id);
            this.refresh();
            Dashboard.refresh();
        }
    }
};

// ==================== 人员管理模块 ====================
const Staff = {
    currentWeek: 1,

    refresh() {
        this.renderStaffTable(DataStore.staff);
        this.bindEvents();
        this.renderSchedule();
        this.renderAttendance();
        this.updateStaffSelect();
    },

    bindEvents() {
        // 标签页切换
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                btn.classList.add('active');
                document.getElementById(`${btn.dataset.tab}-tab`).classList.add('active');
            });
        });

        // 筛选
        document.getElementById('staffSearch').addEventListener('input', () => this.filterStaff());
        document.getElementById('staffPosition').addEventListener('change', () => this.filterStaff());
        document.getElementById('staffStatus').addEventListener('change', () => this.filterStaff());

        // 表单提交
        document.getElementById('staffForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveStaff();
        });
    },

    filterStaff() {
        const search = document.getElementById('staffSearch').value.toLowerCase();
        const position = document.getElementById('staffPosition').value;
        const status = document.getElementById('staffStatus').value;

        let filtered = DataStore.staff.filter(item => {
            const matchSearch = item.name.toLowerCase().includes(search) || item.phone.includes(search);
            const matchPosition = !position || item.position === position;
            const matchStatus = !status || item.status === status;
            return matchSearch && matchPosition && matchStatus;
        });

        this.renderStaffTable(filtered);
    },

    renderStaffTable(data) {
        const tbody = document.getElementById('staffBody');
        tbody.innerHTML = data.map(item => {
            const status = Utils.getStaffStatus(item.status);
            return `
                <tr>
                    <td>${item.name}</td>
                    <td>${Utils.getPositionName(item.position)}</td>
                    <td>${item.phone}</td>
                    <td>${item.joinDate}</td>
                    <td>${Utils.formatMoney(item.salary)}</td>
                    <td><span class="status ${status.class}">${status.text}</span></td>
                    <td>
                        <div class="action-btns">
                            <button class="btn btn-sm btn-secondary" onclick="Staff.editStaff(${item.id})">编辑</button>
                            <button class="btn btn-sm btn-danger" onclick="Staff.deleteStaff(${item.id})">删除</button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    },

    renderSchedule() {
        const days = ['员工', '周一', '周二', '周三', '周四', '周五', '周六', '周日'];
        const activeStaff = DataStore.staff.filter(s => s.status === 'active');

        let html = days.map(day => `<div class="schedule-cell header">${day}</div>`).join('');

        activeStaff.forEach(staff => {
            html += `<div class="schedule-cell"><div class="staff-name">${staff.name}</div></div>`;
            for (let day = 1; day <= 7; day++) {
                const schedule = DataStore.schedules.find(s => s.staffId === staff.id && s.day === day);
                html += `
                    <div class="schedule-cell">
                        ${schedule ? `<div class="schedule-shift">${schedule.shift}</div>` : '<span style="color: #ccc;">休息</span>'}
                    </div>
                `;
            }
        });

        document.getElementById('scheduleGrid').innerHTML = html;
        document.getElementById('weekDisplay').textContent = `2024年第${this.currentWeek}周`;
    },

    renderAttendance() {
        const tbody = document.getElementById('attendanceBody');
        tbody.innerHTML = DataStore.attendance.map(item => {
            const staff = DataStore.staff.find(s => s.id === item.staffId);
            return `
                <tr>
                    <td>${item.date}</td>
                    <td>${staff ? staff.name : '未知'}</td>
                    <td>${item.checkIn}</td>
                    <td>${item.checkOut}</td>
                    <td>${Utils.calculateWorkHours(item.checkIn, item.checkOut)}</td>
                    <td><span class="status ${item.status === 'normal' ? 'status-normal' : 'status-low'}">${item.status === 'normal' ? '正常' : '迟到'}</span></td>
                </tr>
            `;
        }).join('');
    },

    updateStaffSelect() {
        const select = document.getElementById('attendanceStaff');
        select.innerHTML = '<option value="">全部员工</option>' +
            DataStore.staff.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
    },

    openModal(isEdit = false) {
        document.getElementById('staffModal').classList.add('active');
        document.getElementById('staffModalTitle').textContent = isEdit ? '编辑员工' : '添加员工';
        if (!isEdit) {
            document.getElementById('staffForm').reset();
            document.getElementById('staffId').value = '';
            document.getElementById('staffJoinDate').value = new Date().toISOString().split('T')[0];
        }
    },

    closeModal() {
        document.getElementById('staffModal').classList.remove('active');
    },

    editStaff(id) {
        const item = DataStore.staff.find(s => s.id === id);
        if (item) {
            document.getElementById('staffId').value = item.id;
            document.getElementById('staffName').value = item.name;
            document.getElementById('staffPhone').value = item.phone;
            document.getElementById('staffPos').value = item.position;
            document.getElementById('staffSalary').value = item.salary;
            document.getElementById('staffJoinDate').value = item.joinDate;
            document.getElementById('staffStat').value = item.status;
            this.openModal(true);
        }
    },

    saveStaff() {
        const id = document.getElementById('staffId').value;
        const data = {
            name: document.getElementById('staffName').value,
            phone: document.getElementById('staffPhone').value,
            position: document.getElementById('staffPos').value,
            salary: parseFloat(document.getElementById('staffSalary').value),
            joinDate: document.getElementById('staffJoinDate').value,
            status: document.getElementById('staffStat').value
        };

        if (id) {
            const index = DataStore.staff.findIndex(s => s.id == id);
            if (index > -1) {
                DataStore.staff[index] = { ...DataStore.staff[index], ...data };
            }
        } else {
            data.id = Utils.generateId();
            DataStore.staff.push(data);
        }

        this.closeModal();
        this.refresh();
    },

    deleteStaff(id) {
        if (confirm('确定要删除这个员工吗？')) {
            DataStore.staff = DataStore.staff.filter(s => s.id !== id);
            this.refresh();
        }
    },

    prevWeek() {
        if (this.currentWeek > 1) {
            this.currentWeek--;
            this.renderSchedule();
        }
    },

    nextWeek() {
        if (this.currentWeek < 52) {
            this.currentWeek++;
            this.renderSchedule();
        }
    }
};

// ==================== 全局函数 ====================
function openMaterialModal() { Materials.openModal(); }
function closeMaterialModal() { Materials.closeModal(); }
function openRevenueModal() { Revenue.openModal(); }
function closeRevenueModal() { Revenue.closeModal(); }
function openStaffModal() { Staff.openModal(); }
function closeStaffModal() { Staff.closeModal(); }
function prevWeek() { Staff.prevWeek(); }
function nextWeek() { Staff.nextWeek(); }

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    // 设置当前日期
    document.getElementById('currentDate').textContent = Utils.getCurrentDateTime();

    // 初始化导航
    Navigation.init();

    // 初始化各模块
    Dashboard.refresh();
    Materials.refresh();
    Revenue.refresh();
    Staff.refresh();

    // 每分钟更新时间
    setInterval(() => {
        document.getElementById('currentDate').textContent = Utils.getCurrentDateTime();
    }, 60000);
});
