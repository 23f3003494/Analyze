# Data Analysis Dashboard

A professional web-based dashboard for visualizing data analysis results from Python scripts. This project automatically processes data and publishes interactive visualizations via GitHub Pages.

## Features

- **Automated Data Processing**: Python script (`execute.py`) analyzes CSV data and generates JSON results
- **Interactive Dashboard**: Web interface with charts and tables for data visualization
- **CI/CD Pipeline**: Automated workflow using GitHub Actions
- **Code Quality**: Integrated linting with Ruff
- **Responsive Design**: Mobile-friendly interface that works on all devices

## Project Structure

```
Analyze/
├── .github/
│   └── workflows/
│       └── ci.yml          # GitHub Actions workflow
├── assets/
│   └── round_1/
│       ├── data.xlsx       # Original data file
│       └── execute.py      # Original Python script
├── data.csv                # Converted data file
├── execute.py              # Fixed Python analysis script
├── index.html              # Dashboard HTML
├── styles.css              # Dashboard styles
├── script.js               # Dashboard JavaScript
└── README.md               # This file
```

## Requirements

### Python Dependencies
- Python 3.11+
- pandas 2.3+
- ruff (for linting)

### Runtime
The dashboard runs entirely in the browser using vanilla JavaScript and Chart.js for visualizations.

## Setup

### Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/23f3003494/Analyze.git
   cd Analyze
   ```

2. **Install Python dependencies**:
   ```bash
   pip install pandas ruff
   ```

3. **Run the analysis**:
   ```bash
   python execute.py > result.json
   ```

4. **View the dashboard**:
   Open `index.html` in your web browser or use a local server:
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`

### GitHub Pages Deployment

The project automatically deploys to GitHub Pages when you push to the main branch.

1. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Set Source to "GitHub Actions"

2. **Push changes**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **View your dashboard**:
   Visit `https://23f3003494.github.io/Analyze/`

## How It Works

### Data Analysis (`execute.py`)

The Python script performs the following analysis:

1. **Load Data**: Reads `data.csv` containing sales transactions
2. **Calculate Revenue**: Computes revenue as `units × price`
3. **Generate Metrics**:
   - Total row count
   - Number of unique regions
   - Top 3 products by revenue
   - 7-day rolling average revenue by region

### CI/CD Workflow

The GitHub Actions workflow (`.github/workflows/ci.yml`):

1. **Linting**: Runs Ruff to check code quality
2. **Execution**: Runs `execute.py` to generate `result.json`
3. **Deployment**: Publishes the entire site to GitHub Pages

**Note**: `result.json` is generated during CI and is NOT committed to the repository.

### Dashboard Features

- **Automatic Loading**: Loads `result.json` automatically when available
- **Manual Upload**: Drag-and-drop or browse to upload custom JSON files
- **Visualizations**:
  - Summary statistics cards
  - Bar chart of top products by revenue
  - Bar chart of 7-day rolling average by region
  - Interactive data tables
- **Responsive Design**: Adapts to different screen sizes

## Data Format

### Input CSV (`data.csv`)
```csv
date,region,product,units,price
2025-08-17,North,ago,4,74.41
2025-09-04,South,election,29,14.81
...
```

### Output JSON (`result.json`)
```json
{
  "row_count": 500,
  "regions": 4,
  "top_n_products_by_revenue": [
    {
      "product": "brother",
      "revenue": 16325.29
    }
  ],
  "rolling_7d_revenue_by_region": {
    "East": 9209.87,
    "North": 1465.92
  }
}
```

## Development

### Running Locally

1. **Test the Python script**:
   ```bash
   python execute.py
   ```

2. **Check code quality**:
   ```bash
   ruff check .
   ```

3. **Generate test data**:
   ```bash
   python execute.py > result.json
   ```

### Customization

- **Styling**: Edit `styles.css` to customize colors and layout
- **Charts**: Modify `script.js` to change chart types or configurations
- **Analysis**: Update `execute.py` to add new metrics or calculations

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **Backend**: Python 3.11+, Pandas
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Charts**: Chart.js 4.4.0
- **CI/CD**: GitHub Actions
- **Deployment**: GitHub Pages
- **Code Quality**: Ruff

## License

This project is available for educational and demonstration purposes.

## Author

**GitHub**: [23f3003494](https://github.com/23f3003494)

## Contributing

This is a demonstration project, but suggestions and improvements are welcome via issues or pull requests.

## Troubleshooting

### Dashboard not loading data
- Check browser console for errors
- Ensure `result.json` is in the same directory as `index.html`
- Verify the JSON structure matches the expected format

### GitHub Actions failing
- Check that Python 3.11+ is specified in the workflow
- Ensure all dependencies are listed in the install step
- Review the Actions logs for specific error messages

### Data conversion issues
- Verify `data.csv` has the correct columns: date, region, product, units, price
- Check for missing values or incorrect data types
- Ensure dates are in a valid format

## FAQ

**Q: Can I use my own data?**  
A: Yes! Replace `data.csv` with your own data following the same format, or upload a custom `result.json` file to the dashboard.

**Q: How do I update the analysis?**  
A: Modify `execute.py` with your custom logic, then commit and push. GitHub Actions will automatically regenerate the results.

**Q: Can I run this without GitHub Pages?**  
A: Absolutely! Just open `index.html` in a browser or use any web server to host the files.
