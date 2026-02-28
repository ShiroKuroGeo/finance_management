<script setup>
import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js'

import { Pie } from 'vue-chartjs'

ChartJS.register(
    Title,
    Tooltip,
    Legend,
    ArcElement
)

const data = [
    {
        labels: 'Average Savings',
        value: 500,
        color: '#22C55E',
    },
    {
        labels: 'Average Spending',
        value: 1500,
        color: '#EF4444',
    },
]

const chartData = {
    labels: data.map(dn => dn.labels),
    datasets: [
        {
            label: 'Monthly',
            data: data.map(dn => dn.value),
            backgroundColor: data.map(dn => dn.color),
            borderWidth: 0
        }
    ]
}

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '60%',
    plugins: {
        legend: {
            display: false
        }
    }
}

const ratings = (num) => {
    const total = data.reduce((sum, item) => sum + item.value, 0)
    return ((num / total) * 100).toFixed(0) + '%'
}
</script>

<template>
    <div style="height: 290px;">
        <Pie :data="chartData" :options="chartOptions" />
    </div>

    <div class="mt-auto">
        <div class="d-flex justify-content-between align-items-center mb-2" v-for="chart in data" style="font-size:.80rem">
            <span style="color:var(--muted)">{{ chart.labels }}</span>
            <span :style="'color: ' + chart.color">{{ ratings(chart.value) }}</span>
        </div>
    </div>

</template>
