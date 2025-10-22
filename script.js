let productsChart = null;
let regionsChart = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('fileInput');
    const uploadArea = document.getElementById('uploadArea');

    // File input change handler
    fileInput.addEventListener('change', handleFileSelect);

    // Drag and drop handlers
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);

    // Try to load result.json automatically
    loadDefaultData();
});

function handleDragOver(e) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.remove('dragover');

    const files = e.dataTransfer.files;
    if (files.length > 0) {
        processFile(files[0]);
    }
}

function handleFileSelect(e) {
    const files = e.target.files;
    if (files.length > 0) {
        processFile(files[0]);
    }
}

function processFile(file) {
    if (!file.name.endsWith('.json')) {
        showError('Please upload a valid JSON file');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            displayData(data);
        } catch (error) {
            showError('Invalid JSON file: ' + error.message);
        }
    };
    reader.readAsText(file);
}

function loadDefaultData() {
    fetch('result.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('No default data found');
            }
            return response.json();
        })
        .then(data => {
            displayData(data);
        })
        .catch(error => {
            console.log('No default data loaded, waiting for user upload');
        });
}

function displayData(data) {
    hideError();

    // Validate data structure
    if (!data.row_count || !data.regions || !data.top_n_products_by_revenue || !data.rolling_7d_revenue_by_region) {
        showError('Invalid data structure. Please ensure the JSON file contains all required fields.');
        return;
    }

    // Update stats
    document.getElementById('rowCount').textContent = data.row_count.toLocaleString();
    document.getElementById('regionsCount').textContent = data.regions;

    // Display top products
    displayTopProducts(data.top_n_products_by_revenue);

    // Display rolling revenue
    displayRollingRevenue(data.rolling_7d_revenue_by_region);

    // Show dashboard
    document.getElementById('dashboard').style.display = 'block';
}

function displayTopProducts(products) {
    // Prepare data for chart
    const labels = products.map(p => p.product);
    const values = products.map(p => p.revenue);

    // Destroy existing chart if it exists
    if (productsChart) {
        productsChart.destroy();
    }

    // Create chart
    const ctx = document.getElementById('productsChart').getContext('2d');
    productsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Revenue',
                data: values,
                backgroundColor: 'rgba(37, 99, 235, 0.8)',
                borderColor: 'rgba(37, 99, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Revenue: $' + context.parsed.y.toLocaleString(undefined, {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            });
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });

    // Create table
    let tableHTML = '<table><thead><tr><th>Rank</th><th>Product</th><th>Revenue</th></tr></thead><tbody>';
    products.forEach((product, index) => {
        tableHTML += `<tr>
            <td>${index + 1}</td>
            <td>${product.product}</td>
            <td>$${product.revenue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        </tr>`;
    });
    tableHTML += '</tbody></table>';
    document.getElementById('productsTable').innerHTML = tableHTML;
}

function displayRollingRevenue(rollingData) {
    // Prepare data for chart
    const labels = Object.keys(rollingData);
    const values = Object.values(rollingData);

    // Destroy existing chart if it exists
    if (regionsChart) {
        regionsChart.destroy();
    }

    // Create chart
    const ctx = document.getElementById('regionsChart').getContext('2d');
    regionsChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '7-Day Rolling Average',
                data: values,
                backgroundColor: 'rgba(16, 185, 129, 0.8)',
                borderColor: 'rgba(16, 185, 129, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return '7-Day Avg: $' + context.parsed.y.toLocaleString(undefined, {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            });
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                }
            }
        }
    });

    // Create table
    let tableHTML = '<table><thead><tr><th>Region</th><th>7-Day Rolling Average Revenue</th></tr></thead><tbody>';
    labels.forEach((region, index) => {
        tableHTML += `<tr>
            <td>${region}</td>
            <td>$${values[index].toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</td>
        </tr>`;
    });
    tableHTML += '</tbody></table>';
    document.getElementById('regionsTable').innerHTML = tableHTML;
}

function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function hideError() {
    document.getElementById('errorMessage').style.display = 'none';
}
