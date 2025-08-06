const ctx = document.getElementById('myChart');
const arrRight = document.getElementById('arrowRight');
const arrLeft = document.getElementById('arrowLeft');

let myChart;
let registerType = "bar";
let numberArrow = 0; 
let ods = 1000;
let intervalId;

function odswiezanie() {
    const sekundyInput = document.getElementById("sekundy").value;
    clearInterval(intervalId);
    ods = sekundyInput && sekundyInput > 0 ? sekundyInput * 1000 : 1000;
    intervalId = setInterval(stats, ods);
}

function stats() {
    fetch('http://127.0.0.1:5001/system-stats')
        .then(response => response.json())
        .then(data => {
            console.log('Dane:', data);

            let cpuColor = data.CPU > 80 ? 'rgba(255, 99, 132, 0.2)' : 'rgba(54, 162, 235, 0.2)';
            myChart.data.datasets[0].data = [
                data.CPU,
                data.PAMIĘĆ.Procent,
                data['DYSK C'].Procent,
                data['DYSK D'].Procent
            ];

            myChart.data.datasets[0].backgroundColor = [
                cpuColor,  
                'rgba(54, 162, 235, 0.2)',  
                'rgba(255, 206, 86, 0.2)', 
                'rgba(75, 192, 192, 0.2)'   
            ];

            myChart.data.datasets[0].borderColor = [
                cpuColor,  
                'rgba(54, 162, 235, 1)',  
                'rgba(255, 206, 86, 1)',  
                'rgba(75, 192, 192, 1)'   
            ];
            myChart.update();
        })
        .catch(error => console.error('Error:', error));
}

arrRight.onclick = function() {
    numberArrow += 1;
    if (numberArrow == 1) {
        registerType = 'pie';
    }else if(numberArrow > 1){
      registerType = 'pie';
    }
    myChart.config.type = registerType;
    myChart.update();  
};

arrLeft.onclick = function() {
    numberArrow -= 1;
    if (numberArrow == 0) {
        registerType = 'bar'; 
    }else if(numberArrow > 0){
    }registerType = 'bar';
    myChart.config.type = registerType;
    myChart.update();  
};

function updateChart() {
    if (myChart) {
        myChart.destroy();
    }
    
    myChart = new Chart(ctx, {
        type: registerType,
        data: {
            labels: ['CPU', 'RAM', 'DYSK C', 'DYSK D'],
            datasets: [{
                label: 'Zużycie komponentów',
                data: [0, 0, 0, 0],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

window.onload = function() {
    updateChart();
    document.getElementById("sekundy").addEventListener('change', odswiezanie);
    odswiezanie();
};

function downloadCSV(event) {
    event.preventDefault();
    const data = [
        ['Komponent', '%'],
        ['CPU', myChart.data.datasets[0].data[0]],
        ['RAM', myChart.data.datasets[0].data[1]],
        ['DYSKC', myChart.data.datasets[0].data[2]],
        ['DYSKD', myChart.data.datasets[0].data[3]]
    ];

    const csv = data.map(row => row.join(",")).join("\n");

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'stats.csv';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}

function downloadJSON(event) {
    event.preventDefault();
    const data = {
        'CPU': myChart.data.datasets[0].data[0],
        'RAM': myChart.data.datasets[0].data[1],
        'DYSK C': myChart.data.datasets[0].data[2],
        'DYSK D': myChart.data.datasets[0].data[3]
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stats.json`;
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(url);
}
