import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { FormResponse } from '@/types/form';

export const useFormStore = 
defineStore('form', () => {
    //Ответ
    const lastResponse =  ref<FormResponse | null>(null);
    //Загрузка
    const isLoading = ref(false);
    //Изменение данных
    const setLastResponse = (response:
        FormResponse) => {
            lastResponse.value = response
        };
    //Изменение статуса загрузки
    const setLoading = (loading: 
        boolean) => {
            isLoading.value = loading;
        };
    //Вернуть все наружу
    return{
        lastResponse,
        isLoading,
        setLastResponse,
        setLoading,
    };
});