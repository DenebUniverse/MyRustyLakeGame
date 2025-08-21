// 游戏状态对象，用于保存关键信息
let gameState = {
    hasKey: false,
    knowsPassword: false, // 新增：是否知道密码
    isBoxUnlocked: false, // 新增：箱子是否已解锁
    boxPassword: '427',   // 新增：设定正确的密码
    currentScene: 'room1',
    inventory: []
};

// 游戏元素引用
const gameContainer = document.getElementById('game-container');
const surpriseScreen = document.getElementById('surprise-screen'); // 新增：惊喜画面的引用
const scenes = {
    'room1': document.getElementById('scene-room1'),
    'room2': document.getElementById('scene-room2')
};
const objects = {
    key: document.getElementById('key-object'),
    door: document.getElementById('door-object'),
    box: document.getElementById('box-object'),
    paper: document.getElementById('paper-object')
};
const inventory = document.getElementById('inventory');
const messageBox = document.getElementById('message-box');

// 切换场景的函数
function changeScene(newSceneId) {
    if (gameState.currentScene === newSceneId) return;

    scenes[gameState.currentScene].classList.remove('active');
    scenes[newSceneId].classList.add('active');
    gameState.currentScene = newSceneId;
}

// 显示消息提示的函数
function showMessage(text, duration = 2000) {
    messageBox.textContent = text;
    messageBox.style.display = 'block';
    setTimeout(() => {
        messageBox.style.display = 'none';
    }, duration);
}

// 更新物品栏的函数
function updateInventory() {
    inventory.innerHTML = '';
    gameState.inventory.forEach(item => {
        const slot = document.createElement('div');
        slot.className = 'inventory-slot';
        const itemImg = document.createElement('img');
        itemImg.className = 'inventory-item';
        itemImg.src = `assets/${item.image}`;
        slot.appendChild(itemImg);
        inventory.appendChild(slot);
    });
}

// 新增：显示最终惊喜的函数
function showSurprise() {
    gameContainer.classList.add('hidden'); // 隐藏游戏容器
    surpriseScreen.classList.remove('hidden'); // 显示惊喜画面
}

// ---- 事件监听器 ----

objects.key.addEventListener('click', () => {
    if (gameState.currentScene === 'room1' && !gameState.hasKey) {
        gameState.hasKey = true;
        gameState.inventory.push({ id: 'key', image: 'key.png' });
        objects.key.style.display = 'none';
        updateInventory();
        showMessage("你找到了钥匙。");
    }
});

objects.door.addEventListener('click', () => {
    if (gameState.currentScene === 'room1') {
        if (gameState.hasKey) {
            showMessage("门开了，你进入了另一个房间。");
            setTimeout(() => changeScene('room2'), 1000);
        } else {
            showMessage("门是锁着的，你需要一把钥匙。");
        }
    }
});

objects.paper.addEventListener('click', () => {
    if (gameState.currentScene === 'room2' && !gameState.knowsPassword) {
        gameState.knowsPassword = true; // 玩家现在知道密码了
        objects.paper.style.display = 'none';
        showMessage(`你找到了一张纸条，上面写着：${gameState.boxPassword}`);
    }
});

// **核心修改：箱子的点击逻辑**
objects.box.addEventListener('click', () => {
    if (gameState.currentScene === 'room2') {
        if (gameState.isBoxUnlocked) {
            showMessage("箱子已经是空的了。");
            return;
        }

        if (!gameState.knowsPassword) {
            showMessage("这是一个上锁的盒子，需要密码。");
        } else {
            // 使用 prompt 弹出输入框
            const inputPassword = prompt("请输入密码：", "");
            
            if (inputPassword === gameState.boxPassword) {
                // 密码正确
                showMessage("密码正确，箱子打开了！", 2500);
                gameState.isBoxUnlocked = true;
                // 可以在这里改变箱子的图片为打开状态
                objects.box.src = "assets/box_open.png"; // 假设你有一张打开的箱子图片
                
                // 延迟触发惊喜
                setTimeout(showSurprise, 3000);
            } else if (inputPassword !== null) { // 如果用户点击了取消，则不提示错误
                // 密码错误
                showMessage("密码错误！");
            }
        }
    }
});

// 游戏启动时的初始化
window.onload = () => {
    showMessage("欢迎来到这个小小的解谜世界...");
};