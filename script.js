// Ждём полной загрузки страницы
document.addEventListener('DOMContentLoaded', function() {

    // 1. Обновляем год в подвале
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // 2. Обработчик для кнопки "Получить консультацию"
    const ctaButton = document.getElementById('ctaButton');
    const demoMessage = document.getElementById('demoMessage');

    ctaButton.addEventListener('click', function() {
        demoMessage.textContent = 'Спасибо за интерес! В реальном приложении здесь открывалась бы форма заявки. Для примера: заявка №' + Math.floor(Math.random() * 1000) + ' зафиксирована.';
        demoMessage.style.display = 'block';
        this.textContent = 'Заявка отправлена!';
        this.style.background = 'linear-gradient(to right, #4CAF50, #2E7D32)';
        this.disabled = true;

        // Возвращаем кнопку в исходное состояние через 5 секунд
        setTimeout(() => {
            this.textContent = 'Получить консультацию';
            this.style.background = '';
            this.disabled = false;
            demoMessage.style.display = 'none';
        }, 5000);
    });

    // 3. Обработчик для кнопки "Показать статистику"
    const statsButton = document.getElementById('showStatsButton');
    const statsList = document.getElementById('statsList');

    // Данные для статистики
    const companyStats = [
        '🔧 Более 18 лет на рынке холодильных услуг',
        '📈 Обслужено свыше 5000 единиц оборудования',
        '🏆 95% клиентов рекомендуют нас партнёрам',
        '⏱️ Среднее время выезда на срочный ремонт — 2.5 часа'
    ];

    statsButton.addEventListener('click', function() {
        // Очищаем список и добавляем элементы статистики
        statsList.innerHTML = '';
        companyStats.forEach(stat => {
            const li = document.createElement('li');
            li.textContent = stat;
            li.style.animation = 'fadeIn 0.5s ease-out'; // Можно добавить анимацию в CSS
            statsList.appendChild(li);
        });

        // Меняем кнопку
        this.textContent = 'Статистика загружена!';
        this.disabled = true;
        this.style.background = 'linear-gradient(to right, #9E9E9E, #757575)';
    });

    // 4. Простой эффект при наведении на карточки услуг (дополнение к CSS)
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.borderTopColor = '#FF9800';
        });
        card.addEventListener('mouseleave', function() {
            this.style.borderTopColor = '#2a5298';
        });
    });

});