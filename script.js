document.addEventListener('click', function (event) {
    // 1. Ищем нажатую кнопку (по классу .portion-btn или любую кнопку внутри .portions-control)
    const button = event.target.closest('.portion-btn, .portions-control button');
    if (!button) return;

    // 2. Ищем родительскую карточку рецепта
    const card = button.closest('.recipe-card');
    if (!card) return;

    // 3. Ищем элемент с текущим количеством порций
    const countDisplay = card.querySelector('.portion-count');
    if (!countDisplay) return;

    // Запоминаем базовое количество порций при первом нажатии
    if (!card.dataset.initPortions) {
        const startPortions = parseFloat(card.getAttribute('data-base-portions')) || parseFloat(countDisplay.textContent) || 1;
        card.dataset.initPortions = startPortions;
    }

    const basePortions = parseFloat(card.dataset.initPortions);
    let currentPortions = parseFloat(countDisplay.textContent) || basePortions;

    // 4. Определяем действие по классу или по символу внутри кнопки (+ или - / −)
    const btnText = button.textContent.trim();
    const isMinus = button.classList.contains('minus') || btnText === '-' || btnText === '−' || btnText === '–';
    const isPlus = button.classList.contains('plus') || btnText === '+';

    if (isMinus && currentPortions > 1) {
        currentPortions--;
    } else if (isPlus && currentPortions < 30) {
        currentPortions++;
    } else {
        return;
    }

    // Обновляем число порций на экране
    countDisplay.textContent = currentPortions;

    // 5. Пересчитываем все ингредиенты в карточке
    const amounts = card.querySelectorAll('.amount');
    amounts.forEach(function (item) {
        // Если атрибут data-base не задан в HTML, берем и запоминаем стартовое число из текста
        if (!item.dataset.initAmount) {
            const rawVal = item.getAttribute('data-base') || item.textContent.replace(',', '.');
            item.dataset.initAmount = parseFloat(rawVal);
        }

        const baseAmount = parseFloat(item.dataset.initAmount);
        if (!isNaN(baseAmount)) {
            const newAmount = (baseAmount / basePortions) * currentPortions;
            item.textContent = Number.isInteger(newAmount)
                ? newAmount
                : parseFloat(newAmount.toFixed(1));
        }
    });
});
