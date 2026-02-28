<script setup>
import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale
} from 'chart.js'

import { Bar } from 'vue-chartjs'

ChartJS.register(
    Title,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale
)
const data = {
    labels: ['January', 'February', 'March', 'April', 'May'],
    data: [500, 1500, 600, 900, 200]
}

const chartData = {
    labels: data.labels,
    datasets: [
        {
            label: 'Everyday Expenses',
            backgroundColor: '#22C55E',
            data: [500, 1500, 600, 900, 200]
        },
        {
            label: 'Testing',
            backgroundColor: '#EF4444',
            data: [200, 400, 300, 500, 100]
        }
    ]
}
const chartOptions = {
    responsive: true,
    maintainAspectRatio: false
}
</script>

<template>
    <div style="height: 400px;">
        <Bar :data="chartData" :options="chartOptions" />
    </div>
</template>
