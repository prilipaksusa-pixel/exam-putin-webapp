// Инициализация Telegram Web App
const tg = window.Telegram.WebApp;

// Сообщаем телеграму, что приложение готово, и растягиваем его на весь экран
tg.ready();
tg.expand();
tg.setHeaderColor('#0d1117'); // Подгоняем цвет хедера под фон

let selectedTariff = null;

// Логика выбора тарифа
const cards = document.querySelectorAll('.tariff-card');

cards.forEach(card => {
    card.addEventListener('click', () => {
        // Убираем класс active у всех карточек
        cards.forEach(c => c.classList.remove('active'));
        // Добавляем нажатой
        card.classList.add('active');

        // Сохраняем только id выбранного тарифа
        selectedTariff = {
            id: card.dataset.id
        };

        // Настраиваем главную кнопку Telegram внизу экрана
        tg.MainButton.setText('Выбрать тариф');
        tg.MainButton.setParams({
            color: '#00bfff', // Наш акцентный цвет
            text_color: '#ffffff'
        });
        
        // Показываем кнопку
        if (!tg.MainButton.isVisible) {
            tg.MainButton.show();
        }
    });
});

// Слушаем нажатие на главную кнопку Telegram
tg.MainButton.onClick(function() {
    if (selectedTariff) {
        // Отправляем данные обратно в бота (в виде JSON строки)
        tg.sendData(JSON.stringify(selectedTariff));
    }
});
