<template>
    <div class="form-container">
        <h2>Форма В</h2>
        <!-- Форма с обработкой отпрравки-->
         <form @submit.prevent = "submitForm" class="form">
            <!--Имя-->
             <div class="form-group">
                <label for="name">Имя *</label>
                <input
                id="name"
                v-model="formData.name"
                type="text"
                :class="{ 'error': errors.name }"
                @blur="validateName"
                />
                <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
            </div>
            <!--Фамилия-->
            <div class="form-group">
                <label for="surname">Фамилия *</label>
                <input
                id="name"
                v-model="formData.surname"
                type="text"
                :class="{ 'error': errors.surname }"
                @blur="validateSurname"
                />
                <span v-if="errors.surname" class="error-text">{{ errors.surname }}</span>
            </div>
            <!--Отчество-->
            <div class="form-group">
                <label for="patronymic">Отчество *</label>
                <input
                id="patronymic"
                v-model="formData.patronymic"
                type="text"
                :class="{ 'error': errors.patronymic }"
                @blur="validatePatronymic"
                />
                <span v-if="errors.patronymic" class="error-text">{{ errors.patronymic }}</span>
            </div>
            <!--Дата рождения-->
            <div class="form-group">
                <label for="birthDate">Дата рождения *</label>
                <input
                id="birthDate"
                v-model="formData.birthDate"
                type="text"
                :class="{ 'error': errors.birthDate }"
                @blur="validateBirthDate"
                @input="formatBirthDate"
                maxlength="10"
                />
                <span v-if="errors.birthDate" class="error-text">{{ errors.birthDate }}</span>
            </div>
            <!--Логин-->
            <div class="form-group">
                <label for="login">Логин *</label>
                <input
                id="login"
                v-model="formData.login"
                type="text"
                :class="{ 'error': errors.login }"
                @blur="validateLogin"
                @input="formatLogin"
                />
                <span v-if="errors.login" class="error-text">{{ errors.login }}</span>
                <!--Проверка сложности логина-->
                <div v-if="formData.login" class="login-hint">
                    <span :class="{
                        'weak':
                    formData.login.length < 6,
                        'good':
                    formData.login.length >= 6 && formData.login.length < 10,
                        'strong':
                    formData.login.length >= 10
                    }">
                    
                        Длина: {{ formData.login.length }} / 6
                        <span v-if="formData.login.length < 6">❌</span>
                        <span v-else>✅</span>
                    </span>
                    <span v-if="!/^[a-zA-Z]*$/.test(formData.login)" class="error-text">Только латинские буквы</span>
                </div>
            </div>
            <!--Email-->
            <div class="form-group">
                <label for="email">Email</label>
                <input
                id="email"
                v-model="formData.email"
                type="email"
                :class="{ 'error': errors.email }"
                @blur="validateEmail"
                />
                <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
            </div>
             <button 
            type="submit"
            :disabled="!isFormValid || store.isLoading"
            class="submit-btn"
            >
            <!--Изменение текста в зависимости от загрузки-->
            {{ store.isLoading ?
            'Отправка...' : 'Отправить' }}
            </button>
            <!--Статус валидности-->
            <div v-if="isFormValid" class="successs-message">
                Форма заполнена верно.
            </div>
         </form>
    </div>
</template>

<script setup lang="ts">
    import { ref, computed, reactive, onMounted } from 'vue';
    import { useRouter } from 'vue-router';
    import { useFormStore } from '@/stores/formStore';
    import type { FormAData, FormResponse } from '@/types/form';
    import { resolve } from 'path';
    import { fstat } from 'fs';
    const router = useRouter();
    const store = useFormStore();

    const formData = reactive<FormData>({
        name: '',
        surname: '',
        patronymic: '',
        birthDate: '',
        login: '',
        email: '',
    });
    const errors = reactive({
        name: '',
        surname: '',
        patronymic: '',
        birthDate: '',
        login: '',
        email: '',
    });
    //Функции проверки
    //Имя
    const validateName = (): boolean => {
        if(!formData.name.trim()){
            errors.name = 'Введите имя';
            return false;
        }
        errors.name = '';
        return true;
    }
    //Фамилия
    const validateSurname = (): boolean => {
        if(!formData.surname.trim()){
            errors.surname = 'Введите фамилию';
            return false;
        }
        errors.surname = '';
        return true;
    }
    //Отчество
    const validatePatronymic = (): boolean => {
        if(!formData.patronymic.trim()){
            errors.patronymic = 'Введите отчество';
            return false;
        }
        errors.patronymic = '';
        return true;
    }
    //Дата рождения
    const validateBirthDate = (): boolean => {
        if(!formData.birthDate.trim()){
            errors.birthDate = 'Введите Дату рождения';
            return false;
        }
        const dateRegex = /^(\d{2})\.(\d{2})\.(\d{4})$/;
        const match = formData.birthDate.match(dateRegex);

        if (!match) {
            errors.birthDate = 'Введите дату в формате: ДД.ММ.ГГГГ';
            return false;
        }
        //Вытаскиваю дату
        const day = parseInt(match[1], 10);
        const month = parseInt(match[2], 10);
        const year = parseInt(match[3], 10);
        //Проверка правильности
        const date = new Date(year, month - 1, day);

        if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
            errors.birthDate = 'Неверная дата';
            return false;
        }
        //Проверка на будущее
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (date > today) {
            errors.birthDate = 'Дата не может быть в будущем';
            return false;
        }
        //Не страше 150 лет(по яндексу)
        const minDate = new Date();
        minDate.setFullYear(today.getFullYear() - 150);

        if (date < minDate) {
            errors.birthDate ='Дата не может быть раньше '+ minDate.getFullYear() + ' года';
            return false;
        }

        errors.birthDate = ''
        return true;

    };
    //Логин
    const validateLogin = (): boolean => {
        if(!formData.login.trim()){
            errors.login = 'Введите логин';
            return false;
        }
        if (formData.login.length < 6) {
            errors.login = 'Минимальная дляна логина 6 символов';
            return false;
        }
        //Проверка нна латинские буквы
        if (!/^[a-zA-Z]+$/.test(formData.login)) {
            errors.login = 'Логинн может содержать только латинские буквы';
            return false;
        }
        errors.login = '';
        return true;
    };
    //Email
    const validateEmail = (): boolean =>{
        if(formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)){
                errors.email = 'Введите корректный Email';
                return false;
            }
            errors.email ='';
            return true;
    }
    //Автоформат даты рождения
    const formatBirthDate = () => {
        let numbers = formData.birthDate.replace(/\D/g, '');
        let formatted = '';

        //Формат ДД.ММ.ГГГГ
        if (numbers.length > 0) {
            formatted = numbers.substring(0, 2);
        }
        if (numbers.length > 2) {
            formatted += '.' + numbers.substring(2, 4);
        }
        if (numbers.length > 4) {
            formatted += '.' + numbers.substring(4, 8);
        }

        formData.birthDate = formatted;
    };
    //Проверка валидности всей формы
    const isFormValid = computed(() =>{
        const isNameValid = validateName();
        const isSurnameValid = validateSurname();
        const isPatronymicValid = validatePatronymic();
        const isBirthDateValid = validateBirthDate();
        const isLoginValid = validateLogin();
        const isEmailValid = formData.email ? validateEmail(): true;

        return isNameValid && isSurnameValid && isPatronymicValid && isBirthDateValid && isLoginValid  && isEmailValid;
    });
    //Функция отправки формы
    const submitForm = async () => {
        console.log('Попытка отправки формы...');
        
    

    if (!isFormValid.value) {
        alert('Проверьте введенные данные');
        return;
    }

    console.log('Проверки пройдены, начинается отправка...');

    store.setLoading(true);

    try{
        console.log('Отправка на сервер...');

        const response: FormResponse = await new Promise((resolve) => {
            setTimeout(() => {
                if (Math.random() > 0.11){
                    //Успешная отправка с шансом 89% сделал с помощью Random.org
                    const successResponse = {
                        requestId: Math.random().toString(32).substr(2, 9),
                        classifier: `form-b-${Date.now()}` //Временная метка
                    };
                    console.log('Успешно', successResponse);
                    resolve(successResponse);
                } else {
                    //Неуспешная отправка с шансом 11%
                    const errorResponse = {
                        error: 'Ошибка при отправке формы B на сервер'
                    };
                    console.log('Ошибка', errorResponse);
                    resolve(errorResponse);
                }
            }, 1500);
        });

        store.setLastResponse(response);

        if (!response.error) {
            console.log('Переход на страниу успеха');
            router.push('/success');
        } else {
            console.log('Показ ошибки');
            alert(response.error);
        }
    } catch (error) {
        //Ловлю любые непредвиденные ошибки
        console.error('Произошла непредвиденная ошибка: ', error);
        alert('роизошла ошибка при отправке формы. Попробуйте еще раз.');
    } finally {
        //Выключения состояния загрузки
        store.setLoading(false);
        console.log('Загрузка завершена');
    }
}
    //Компонент загрузился
    onMounted(() =>{
        console.log('Компонент FormB загружен и готов к работе!');
    });
</script>

<style lang="css" scoped>

    .form-container {
        max-width: 800px;
        margin:  0 auto;
        padding: 30px;
        background-color: #f8f9fa;
    }

    .form-container h2 {
        text-align: center;
        color: #333;
        margin-bottom: 30px;
        font-size: 24px;
    }

    .form {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .form-group {
        display: flex;
        flex-direction: column;
    }

    label {
        margin-bottom: 8px;
        font-weight: bold;
        color: #555;
        font-size: 14px;
    }

    input{
        padding: 12px 15px;
        border-color: #28a745;
        box-shadow: 0 0 0 3px rgba(40, 170, 70, 0.1);
    }

    input:focus {
        outline: none;
        border-color: #28a745;
        box-shadow: 0 0 0 3px rgba(40, 170, 70, 0.1);
    }

    input.error {
        border-color: #dc3545;
        background-color: #fff5f5;
    }

    .error-text {
        color: #dc3545;
        font-size: 14px;
        margin-top: 5px;
        font-weight: 500;
    }

    .login-hint {
        margin-top: 8px;
        font-size: 14px;
    }

    .login-hint span.weak {
        color: #dc3545;
    }

    .login-hint span.good {
        color: #ffc107;
    }

    .login-hint span.strong {
        color: #28a745;
    }

    .submit-btn{
        padding: 15px 30px;
        background-color: #28a745;
        color: white;
        border: none;
        border-radius: 6px;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
        margin-top: 10px;
    }

    .submit-btn:disabled {
        background-color: #6c757d;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
    }


</style>