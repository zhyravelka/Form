document.addEventListener('DOMContentLoaded', function() {
    const fullnameInput = document.getElementById('fullname');
    const fullnameGroup = fullnameInput.parentElement;
    
    const countryInput = document.getElementById('country');
    const countryGroup = countryInput.parentElement.parentElement; // враховуємо select-wrapper
    const dropdown = document.getElementById('countryDropdown');
    const dropdownItems = dropdown.querySelectorAll('.dropdown-item');
    
    // Функція для валідації імені
    function validateFullname(value) {
        // Перевіряємо чи містить тільки букви та пробіли, мінімум 2 символи
        const nameRegex = /^[a-zA-Zа-яА-ЯёЁіІїЇєЄ\s]{2,}$/;
        return nameRegex.test(value.trim());
    }
    
    // Функція для валідації країни
    function validateCountry(value) {
        // Список допустимих значень з dropdown
        const validCountries = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'];
        
        // Перевіряємо чи значення є в списку допустимих або відповідає загальному паттерну
        if (validCountries.includes(value.trim())) {
            return true;
        }
        
        // Або перевіряємо загальний паттерн для країн (букви, цифри, пробіли)
        const countryRegex = /^[a-zA-Zа-яА-ЯёЁіІїЇєЄ0-9\s]{2,}$/;
        return countryRegex.test(value.trim());
    }
    
    // === FULLNAME HANDLERS ===
    
    // Обробник для втрати фокусу
    fullnameInput.addEventListener('blur', function() {
        const value = this.value.trim();
        
        // Прибираємо попередні класи
        fullnameGroup.classList.remove('error', 'valid');
        
        if (value === '') {
            // Якщо поле пусте, показуємо помилку
            fullnameGroup.classList.add('error');
        } else if (!validateFullname(value)) {
            // Якщо валідація не пройшла
            fullnameGroup.classList.add('error');
        } else {
            // Якщо все добре
            fullnameGroup.classList.add('valid');
        }
    });
    
    // Прибираємо error клас при фокусі
    fullnameInput.addEventListener('focus', function() {
        fullnameGroup.classList.remove('error', 'valid');
    });
    
    // Обробник для введення тексту
    fullnameInput.addEventListener('input', function() {
        const value = this.value.trim();
        
        // Якщо користувач почав вводити, прибираємо error
        if (fullnameGroup.classList.contains('error') && value.length > 0) {
            fullnameGroup.classList.remove('error');
        }
    });
    
    // === COUNTRY DROPDOWN HANDLERS ===
    // Показати dropdown при фокусі
    countryInput.addEventListener('focus', function() {
        dropdown.classList.add('show');
        countryGroup.classList.remove('error', 'valid');
    });
    
    // Приховати dropdown при втраті фокусу
    countryInput.addEventListener('blur', function() {
        setTimeout(() => {
            dropdown.classList.remove('show');
            
            const value = this.value.trim();
            countryGroup.classList.remove('error', 'valid');
            
            if (value === '') {
                countryGroup.classList.add('error');
            } else if (!validateCountry(value)) {
                countryGroup.classList.add('error');
            } else {
                countryGroup.classList.add('valid');
            }
        }, 200);
    });
    
    // Фільтрація dropdown при введенні
    countryInput.addEventListener('input', function() {
        const value = this.value.toLowerCase();
        dropdown.classList.add('show');
        
        dropdownItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(value)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
        
        // Прибираємо error при введенні
        if (countryGroup.classList.contains('error') && value.length > 0) {
            countryGroup.classList.remove('error');
        }
    });
    
    // Обробка кліків по dropdown елементах
    dropdownItems.forEach(item => {
        item.addEventListener('click', function() {
            countryInput.value = this.textContent;
            dropdown.classList.remove('show');
            countryGroup.classList.remove('error');
            countryGroup.classList.add('valid');
        });
    });
    
    // Закрити dropdown при кліку поза ним
    document.addEventListener('click', function(e) {
        if (!countryInput.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.remove('show');
        }
    });
});