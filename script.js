function selectPlatform(platform) {
    document.querySelectorAll('.platform-card').forEach(card => {
        card.classList.remove('selected');
    });

    document.getElementById(`${platform}-card`).classList.add('selected');

    document.getElementById('username-section').classList.remove('hidden');
}

function selectMission(type, amount) {
    const progressBar = document.getElementById(`${type}-progress`);
    const progressFill = progressBar.querySelector('.progress-fill');
    const buttonsContainer = document.getElementById(`${type}-buttons`);

    progressBar.classList.remove('hidden');
    progressFill.style.width = "0%";
    buttonsContainer.innerHTML = "";

    let completed = 0;
    for (let i = 0; i < amount; i++) {
        const btn = document.createElement('button');
        btn.className = "action-button px-3 py-2 rounded text-sm";
        btn.innerText = `Task ${i + 1}`;
        btn.onclick = () => {
            btn.classList.add('completed');
            completed++;
            const percentage = Math.floor((completed / amount) * 100);
            progressFill.style.width = `${percentage}%`;
            updateTotalProgress();
        };
        buttonsContainer.appendChild(btn);
    }
}

function updateTotalProgress() {
    let totalPercentage = 0;
    document.querySelectorAll('.progress-fill').forEach(bar => {
        const width = parseInt(bar.style.width) || 0;
        totalPercentage += width;
    });
    totalPercentage = Math.floor(totalPercentage / document.querySelectorAll('.progress-fill').length);
    document.getElementById('total-progress').innerText = `${totalPercentage}%`;
}
