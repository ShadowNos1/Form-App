<template>
    <!-- Внешний вид-->
     <div class="form-container">
        <h2>Форма А</h2>
        <!-- Форма с обработкой отпрравки-->
         <form @submit.prevent = "submitForm" class="form">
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

            <div class="form-group">
                <label for="inn">ИНН *</label>
                <input
                id="inn"
                v-model="formData.inn"
                type="text"
                :class="{ 'error': errors.inn }"
                @blur="validateInn"
                />
                <span v-if="errors.inn" class="error-text">{{ errors.inn }}</span>
            </div>

            <div class="form-group">
                <label for="phone">Телефон *</label>
                <input
                id="phone"
                v-model="formData.phone"
                type="text"
                :class="{ 'error': errors.phone }"
                @blur="validatePhone"
                @input="formatPhone"
                placeholder="+7 (XXX) XXX-XX-XX"
                />
                <span v-if="errors.phone" class="error-text">{{ errors.phone }}</span>
            </div>
            <!--Кнопка отправки-->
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
    const router = useRouter();
    const store = useFormStore();

    const formData = reactive<FormData>({
        name: '',
        email: '',
        inn: '',
        phone: '',
    });
    const errors = reactive({
        name: '',
        email: '',
        inn: '',
        phone: '',
    })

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
    //Email
    const validateEmail = (): boolean =>{
        if(formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)){
                errors.email = 'Введите корректный Email';
                return false;
            }
            errors.email ='';
            return true;
    }
    //ИНН
    const validateInn = (): boolean =>{
        const inn = formData.inn.replace(/\D/g, '');
        if(!inn){
            errors.inn = 'Введите ИНН';
            return false;
        }
        //Проверка длины
        if (inn.length !== 10 && inn.length !== 12){
            errors.inn = 'Введите корректный ИНН(10 или 12 цифр)';
            return false;
        }
        //Проверка для 10
        if (inn.length === 10) {
            const coef = [2, 4, 10, 3, 5, 9, 4, 6, 8];
            let sum = 0;

            for (let i = 0; i < 9; i++){
                sum += parseInt(inn[i]) * coef[i];
            }
            const checkDigit = (sum % 11) % 10;
            if (parseInt(inn[9]) !== checkDigit){
                errors.inn = 'Введите корректный ИНН';
                return false;
            }
        }
        //Проверка для 12
        if (inn.length === 12) {
            const coef1 = [7, 2, 4, 10, 3, 5, 9, 4, 6, 8];
            const coef2 = [3, 7, 2, 4, 10, 3, 5, 9, 4, 6, 8];
            let sum1 = 0;
            let sum2 = 0;

            for (let i = 0; i < 10; i++){
                sum1 += parseInt(inn[i]) * coef1[i];
            }
            for (let i = 0; i < 11; i++){
                sum1 += parseInt(inn[i]) * coef2[i];
            }

            const checkDigit1 = (sum1 % 11) % 10;
            const checkDigit2 = (sum2 % 11) % 10;

            if (parseInt(inn[10]) != checkDigit1 || parseInt(inn[11]) !== checkDigit2){
                errors.inn = 'Введите корректный ИНН';
                return false;
            }
        }
        //Успех
        errors.inn = '';
        return true;
    };
    //Телефон
    const validatePhone = (): boolean =>{
        const phone = formData.phone.replace(/\D/g, '');
        if (!phone) {
            errors.phone = 'Введите номер телефона';
            return false;
        }

        if (phone.length !== 11 || !phone.startsWith('7')) {
            errors.phone = 'Номер телефонна долен быть в формате +7 (XXX) XXX-XX-XX'
            return false;
        }
        errors.phone = '';
        return true;
    };
    //Автоформат номера
    const formatPhone = () => {
        let numbers = formData.phone.replace(/\D/g, '');
        numbers = numbers.substring(0, 11);
    
    // Простое форматирование
    if (numbers.length === 0) return;
    
    let formatted = '+7';
    if (numbers.length > 1) formatted += ` (${numbers.substring(1, 4)}`;
    if (numbers.length > 4) formatted += `) ${numbers.substring(4, 7)}`;
    if (numbers.length > 7) formatted += `-${numbers.substring(7, 9)}`;
    if (numbers.length > 9) formatted += `-${numbers.substring(9, 11)}`;
    
    formData.phone = formatted;

    };

    //Проверка валидности всей формы
    const isFormValid = computed(() =>{
        const isNameValid = validateName();
        const isEmailValid = formData.email ? validateEmail(): true;
        const isInnValid = validateInn();
        const isPhoneValid = validatePhone();

        return isNameValid && isEmailValid && isInnValid && isPhoneValid;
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
                        classifier: `form-a-${Date.now()}` //Временная метка
                    };
                    console.log('Успешно', successResponse);
                    resolve(successResponse);
                } else {
                    //Неуспешная отправка с шансом 11%
                    const errorResponse = {
                        error: 'Ошибка при отправке формы А на сервер'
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
        console.log('Компонент FormA загружен и готов к работе!');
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