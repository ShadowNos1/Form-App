<template>
    <div class="success-page">
        <div class="success-card">
            <h1>Результат отправки формы</h1>
            
            
            <div v-if="store.lastResponse" class="response-content">
                <!--Успешный успех-->
                <div v-if="store.lastResponse.requestId" class="success-result">
                    <h2>Форма успешно отправлена</h2>
                    <div class="response-data">
                        <div class="data-item">
                            <label>Request ID</label>
                            <span class="request-id">{{ store.lastResponse.requestId }}</span>
                        </div>
                        <div class="data-item">
                            <label>Classifier</label>
                            <span class="classifier">{{ store.lastResponse.classifier }}</span>
                        </div>
                        <div class="data-item">
                            <label>Врремя обработки:</label>
                            <span class="timestamp">{{ currentTime }}</span>
                        </div>
                    </div>
                </div>
                <!--Неуспешный не успех-->
                <div v-else-if="store.lastResponse.error" class="error-result">
                    <h2>Ошибка при отправке</h2>
                    <div class="error-message">{{ store.lastResponse.error }}</div>
                </div>
            </div>
            <div v-else class="no-data">
                <p>Нет данных</p>
                <p>Заполните форму заново</p>
            </div>
            <div class="navigation-actions">
                <router-link to="/form/a" class="action-btn first">Заполнить форму А</router-link>
                <router-link to="/form/b" class="action-btn second">Заполнить форму В</router-link>
                <button @click="clearResults" class="action-btn outline">Очистить результаты</button>
            </div>
        </div> 
    </div>
</template>

<script setup lang="ts">
    import { computed } from 'vue';
    import { useFormStore } from '@/stores/formStore';

    const store = useFormStore();
    const currentTime = computed(() => {
        return new
        Date().toLocaleString('ru-RU')
    })
    const  clearResults = () => {
        store.setLastResponse(null)
    }
</script>

<style lang="css" scoped>

    .success-page {
        max-width: 800px;
        margin: 0 auto;
        padding: 20px;
    }

    .success-card {
        background: white;
        border-radius: 10px;
        padding: 40px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .success-card h1 {
        text-align: center;
        color: #2c3e50;
        margin-bottom: 30px;
        font-size: 28px;
    }

    .response-content {
        margin: 30px 0;
    }
    
    .success-result h2 {
        color: #e74c3c;
        margin-bottom: 20px;
    }

    .error-result h2 {
        color: #e74c3c;
        margin-bottom: 20px;
    }
    
    .response-data {
        background: #f8f9fa;
        padding:  20px;
        border-radius: 8px;
        border-left: 4px solid #27ae60;
    }
    
    .data-item {
        display: flex;
        align-items: center;
        margin-bottom: 15px;
    }

    .data-item:last-child {
        margin-bottom: 0;
    }

    .data-item label {
        font-weight: bold;
        min-width: 150px;
        color: #2c3e50;
    }

    .request-id {
        background: #e9ecef;
        padding: 4px 8px;
        border-radius: 4px;
        font-weight: bold;
    }

    .classifier {
        color: #3498db;
    }

    .timestamp {
        color: #7f8c8d;
    }

    .no-data {
        text-align: center;
        color: #7f8c8d;
        padding: 40px 0;
    }

    .no-data p{
        margin-bottom: 10px;
    }

    .navigation-actions {
        display: flex;
        gap: 15px;
        justify-content: center;
        flex-wrap: wrap;
        margin-top: 30px;
    }

    .action-btn {
        padding: 12px 24px;
        border: none;
        border-radius: 6px;
        text-decoration: none;
        font-weight: 500;
        transition: all 0.3s ease;
        cursor: pointer;
        font-size: 14px;
    }

    .action-btn.first {
        background-color: #3498db;
        color: white;
    }

    .action-btn.second {
        background-color: #27ae60;
        color: white;
    }

    .action-btn.outline {
        background-color: transparent;
        color: #7f8c8d;
        border: 2px solid #bdc3c7;
    }

    .action-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }

    .action-btn.first:hover {
        background-color: #2980b9;
    }

    .action-btn.second:hover {
        background-color: #219a52;
    }

    .action-btn.outline:hover {
        color: #2c3e50;
        background-color: #ecf0ec;
    }
</style>