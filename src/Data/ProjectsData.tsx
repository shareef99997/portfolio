import { Project } from '../types/Types';
import powerbiIcon from '../Assets/Logos/power_bi_icon.svg';
import sqlIcon from '../Assets/Logos/sql.svg';
import pythonIcon from '../Assets/Logos/python.svg';
import excelIcon from '../Assets/Logos/excel.svg';
import flutterIcon from '../Assets/Logos/flutter.svg';
import codeIcon from '../Assets/Logos/programming.svg';
import reactIcon from '../Assets/Logos/react.svg';
import filtterIcon from '../Assets/Logos/filtter.svg';
// Wallpapers
import globalElectronicsWallpaper from '../Assets/Projects/Power BI/Global-Electronics-Retail-PowerBI/assets/Global_Electronics.png';
import atlasLabWallpaper from '../Assets/Projects/Power BI/Atlas-Lab-HR-Project/assets/banner-image-1320x743.webp';
import motorInsuranceWallpaper from '../Assets/Projects/Power BI/Motor-Insurance-Claims-PowerBI/assets/motor-insurance.jpg';
import coffeeBeanWallpaper from '../Assets/Projects/Power BI/Coffee-Bean-Sales-Analytics/assets/Coffee-Analysis.jpg';
import crmWallpaper from '../Assets/Projects/Power BI/CRM-Sales-Analytics/assets/CRM-Analysis.jpg';
import netflixWallpaper from '../Assets/Projects/SQL/Netflix-SQL-Project/assests/netflix_logo.png';
import nationsWallpaper from '../Assets/Projects/SQL/World-Nations-SQL-Project/assets/globe-wallpaper.jpg';
import stcTvWallpaper from '../Assets/Projects/Python/STC-TV-Analytics-Python-Project/assets/STC-01-1536x767.png';
import usaRealEstateWallpaper from '../Assets/Projects/Python/USA-Real-Estate-Python-Project/assets/Real_Estate_Image.png';
import nobelPrizeWallpaper from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/Nobel_Prize.png';
import bikesExcelWallpaper from '../Assets/Projects/Excel/Bikes-Excle-Project/assets/Recyle-Sports2.webp';
import customerChurnWallpaper from '../Assets/Projects/Excel/Customer-Churn-Excel-Project/assets/istockphoto-1412621642-612x612.jpg';
import dripStoreWallpaper from '../Assets/Projects/Flutter/Drip-Store/assets/play_store_512.png';
import semsarWallpaper from '../Assets/Projects/Flutter/Semsar/assets/LOGO.png';
import ideasWallpaper from '../Assets/Projects/React/26-Ideas/assets/logo.jpg';
import realEstateWallpaper from '../Assets/Projects/React/Real Estate House Idea/assets/LOGO.png';

// Global Electronics Screenshots
import globalElectronicsSc1 from '../Assets/Projects/Power BI/Global-Electronics-Retail-PowerBI/assets/Screenshots/overview.png';
import globalElectronicsSc2 from '../Assets/Projects/Power BI/Global-Electronics-Retail-PowerBI/assets/Screenshots/Sales Performance.png';
import globalElectronicsSc3 from '../Assets/Projects/Power BI/Global-Electronics-Retail-PowerBI/assets/Screenshots/customer demograpghy.png';
import globalElectronicsSc4 from '../Assets/Projects/Power BI/Global-Electronics-Retail-PowerBI/assets/Screenshots/store performance.png';
import globalElectronicsSc5 from '../Assets/Projects/Power BI/Global-Electronics-Retail-PowerBI/assets/Screenshots/order & delivery.png';
import globalElectronicsSc6 from '../Assets/Projects/Power BI/Global-Electronics-Retail-PowerBI/assets/Screenshots/data model.png';

// Drip Store Screenshots
import dripStoreSc1 from '../Assets/Projects/Flutter/Drip-Store/assets/screenshots/1.webp';
import dripStoreSc2 from '../Assets/Projects/Flutter/Drip-Store/assets/screenshots/2.png';
import dripStoreSc3 from '../Assets/Projects/Flutter/Drip-Store/assets/screenshots/3.png';
import dripStoreSc4 from '../Assets/Projects/Flutter/Drip-Store/assets/screenshots/4.png';
import dripStoreSc5 from '../Assets/Projects/Flutter/Drip-Store/assets/screenshots/5.png';

// Semsar Screenshots
import semsarSc1 from '../Assets/Projects/Flutter/Semsar/assets/screenshots/1.png';
import semsarSc2 from '../Assets/Projects/Flutter/Semsar/assets/screenshots/2.jpg';
import semsarSc3 from '../Assets/Projects/Flutter/Semsar/assets/screenshots/3.jpg';
import semsarSc4 from '../Assets/Projects/Flutter/Semsar/assets/screenshots/4.jpg';
import semsarSc5 from '../Assets/Projects/Flutter/Semsar/assets/screenshots/home.jpg';
import semsarSc6 from '../Assets/Projects/Flutter/Semsar/assets/screenshots/Order.jpg';

// 26 Ideas Screenshots
import ideasSc1 from '../Assets/Projects/React/26-Ideas/assets/screenshots/1.png';
import ideasSc2 from '../Assets/Projects/React/26-Ideas/assets/screenshots/2.png';
import ideasSc3 from '../Assets/Projects/React/26-Ideas/assets/screenshots/3.png';
import ideasSc4 from '../Assets/Projects/React/26-Ideas/assets/screenshots/4.png';

// Real Estate Screenshots
import realEstateSc1 from '../Assets/Projects/React/Real Estate House Idea/assets/screenshots/1.png';
import realEstateSc2 from '../Assets/Projects/React/Real Estate House Idea/assets/screenshots/2.png';
import realEstateSc3 from '../Assets/Projects/React/Real Estate House Idea/assets/screenshots/3.png';

// Atlas Lab HR Screenshots
import atlasLabSc1 from '../Assets/Projects/Power BI/Atlas-Lab-HR-Project/assets/screenshots/overview.png';
import atlasLabSc2 from '../Assets/Projects/Power BI/Atlas-Lab-HR-Project/assets/screenshots/demographics.png';
import atlasLabSc3 from '../Assets/Projects/Power BI/Atlas-Lab-HR-Project/assets/screenshots/performance_tracker.png';
import atlasLabSc4 from '../Assets/Projects/Power BI/Atlas-Lab-HR-Project/assets/screenshots/attrition.png';
import atlasLabSc5 from '../Assets/Projects/Power BI/Atlas-Lab-HR-Project/assets/screenshots/data_model.png';

// Motor Insurance Screenshots
import motorInsuranceSc1 from '../Assets/Projects/Power BI/Motor-Insurance-Claims-PowerBI/assets/screenshots/Overview.png';
import motorInsuranceSc2 from '../Assets/Projects/Power BI/Motor-Insurance-Claims-PowerBI/assets/screenshots/Customer Profile.png';
import motorInsuranceSc3 from '../Assets/Projects/Power BI/Motor-Insurance-Claims-PowerBI/assets/screenshots/Claims & Incident.png';
import motorInsuranceSc4 from '../Assets/Projects/Power BI/Motor-Insurance-Claims-PowerBI/assets/screenshots/Vehicle Inteligance.png';
import motorInsuranceSc5 from '../Assets/Projects/Power BI/Motor-Insurance-Claims-PowerBI/assets/screenshots/Fraud Detection.png';
import motorInsuranceSc6 from '../Assets/Projects/Power BI/Motor-Insurance-Claims-PowerBI/assets/screenshots/data model.png';

// Netflix SQL Screenshots
import netflixSc1 from '../Assets/Projects/SQL/Netflix-SQL-Project/assests/screenshots/1.png';
import netflixSc2 from '../Assets/Projects/SQL/Netflix-SQL-Project/assests/screenshots/2.png';

// World Nations SQL Screenshots
import nationsSc1 from '../Assets/Projects/SQL/World-Nations-SQL-Project/assets/screenshots/1.png';
import nationsSc2 from '../Assets/Projects/SQL/World-Nations-SQL-Project/assets/screenshots/2.png';

// STC TV Analytics Screenshots
import stcTvSc1 from '../Assets/Projects/Python/STC-TV-Analytics-Python-Project/assets/screenshots/1.png';
import stcTvSc2 from '../Assets/Projects/Python/STC-TV-Analytics-Python-Project/assets/screenshots/2.png';
import stcTvSc3 from '../Assets/Projects/Python/STC-TV-Analytics-Python-Project/assets/screenshots/3.png';
import stcTvSc4 from '../Assets/Projects/Python/STC-TV-Analytics-Python-Project/assets/screenshots/4.png';
import stcTvSc5 from '../Assets/Projects/Python/STC-TV-Analytics-Python-Project/assets/screenshots/5.png';

// USA Real Estate Screenshots
import usaRealEstateSc1 from '../Assets/Projects/Python/USA-Real-Estate-Python-Project/assets/screenshots/Correlation Heatmap.png';
import usaRealEstateSc2 from '../Assets/Projects/Python/USA-Real-Estate-Python-Project/assets/screenshots/Distribution of House Prices.png';
import usaRealEstateSc3 from '../Assets/Projects/Python/USA-Real-Estate-Python-Project/assets/screenshots/Price by Number of Bedrooms.png';
import usaRealEstateSc4 from '../Assets/Projects/Python/USA-Real-Estate-Python-Project/assets/screenshots/Price with Number of Bathrooms.png';
import usaRealEstateSc5 from '../Assets/Projects/Python/USA-Real-Estate-Python-Project/assets/screenshots/States with Most Listings.png';
import usaRealEstateSc6 from '../Assets/Projects/Python/USA-Real-Estate-Python-Project/assets/screenshots/Top 10 Most Expensive Cities.png';
import usaRealEstateSc7 from '../Assets/Projects/Python/USA-Real-Estate-Python-Project/assets/screenshots/Top 10 States by Average Price.png';

// Nobel Prize Screenshots
import nobelPrizeSc1 from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/screenshots/age_distribution.png';
import nobelPrizeSc2 from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/screenshots/avg_age_by_category.png';
import nobelPrizeSc3 from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/screenshots/avg_age_by_decade.png';
import nobelPrizeSc4 from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/screenshots/gender_distribution.png';
import nobelPrizeSc5 from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/screenshots/gender_distribution_by_category.png';
import nobelPrizeSc6 from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/screenshots/gender_trend_over_time.png';
import nobelPrizeSc7 from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/screenshots/nobel_prizes_by_category.png';
import nobelPrizeSc8 from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/screenshots/prizes_per_year.png';
import nobelPrizeSc9 from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/screenshots/top_birth_countries.png';
import nobelPrizeSc10 from '../Assets/Projects/Python/Nobel-Prize-Python-Project/assets/screenshots/top_organization_countries.png';

// Bikes Excel Screenshots
import bikesExcelSc1 from '../Assets/Projects/Excel/Bikes-Excle-Project/assets/screenshots/Overview.png';
import bikesExcelSc2 from '../Assets/Projects/Excel/Bikes-Excle-Project/assets/screenshots/Bike Buyers.png';
import bikesExcelSc3 from '../Assets/Projects/Excel/Bikes-Excle-Project/assets/screenshots/Data.png';
import bikesExcelSc4 from '../Assets/Projects/Excel/Bikes-Excle-Project/assets/screenshots/Pivot Table.png';


// Customer Churn Excel Screenshots
import customerChurnSc1 from '../Assets/Projects/Excel/Customer-Churn-Excel-Project/assets/screenshots/Overview.png';
import customerChurnSc2 from '../Assets/Projects/Excel/Customer-Churn-Excel-Project/assets/screenshots/Analysis.png';
import customerChurnSc3 from '../Assets/Projects/Excel/Customer-Churn-Excel-Project/assets/screenshots/Aggregate.png';

// Coffee Bean Sales Analytics Screenshots
import coffeeBeanSc1 from '../Assets/Projects/Power BI/Coffee-Bean-Sales-Analytics/assets/screenshots/dashboard_full.png';
import coffeeBeanSc2 from '../Assets/Projects/Power BI/Coffee-Bean-Sales-Analytics/assets/screenshots/trend_line.png';
import coffeeBeanSc3 from '../Assets/Projects/Power BI/Coffee-Bean-Sales-Analytics/assets/screenshots/matrix.png';
import coffeeBeanSc4 from '../Assets/Projects/Power BI/Coffee-Bean-Sales-Analytics/assets/screenshots/donut_discount.png';
import coffeeBeanSc5 from '../Assets/Projects/Power BI/Coffee-Bean-Sales-Analytics/assets/screenshots/bar_city.png';
import coffeeBeanSc6 from '../Assets/Projects/Power BI/Coffee-Bean-Sales-Analytics/assets/screenshots/treemap_product.png';

// CRM Sales Analytics Screenshots
import crmSc1 from '../Assets/Projects/Power BI/CRM-Sales-Analytics/assets/screenshots/Overview.png';
import crmSc2 from '../Assets/Projects/Power BI/CRM-Sales-Analytics/assets/screenshots/Performance Insights.png';
import crmSc3 from '../Assets/Projects/Power BI/CRM-Sales-Analytics/assets/screenshots/Sales Analytics.png';
import crmSc4 from '../Assets/Projects/Power BI/CRM-Sales-Analytics/assets/screenshots/Client Overview.png';

import { useLanguage } from "../Context/LanguageContext";

const projectsData = {
    en: {
        categories: [
            { name: "All", icon: filtterIcon },
            { name: "Power BI", icon: powerbiIcon },
            { name: "SQL", icon: sqlIcon },
            { name: "Python", icon: pythonIcon },
            { name: "Excel", icon: excelIcon },
            { name: "Software Development", icon: codeIcon }
        ],
        projects: [
            {
                id: "1",
                title: "Global Electronics Sales Performance",
                description: "An electronics retailer sold nearly 198,000 units. Which products brought in the most revenue?",
                longDescription: "I built a Power BI model that connects sales to products, stores and customers. The report lets a retail manager trace a change in sales back to a category, compare stores and check how quickly orders moved through fulfillment.",
                image: globalElectronicsWallpaper,
                screenshots: [
                    globalElectronicsSc1,
                    globalElectronicsSc2,
                    globalElectronicsSc3,
                    globalElectronicsSc4,
                    globalElectronicsSc5,
                    globalElectronicsSc6,
                ],
                category: "Power BI",
                categoryIcon: powerbiIcon,
                technologies: ["Power BI", "DAX","Power Query","Data Modeling"],
                features: [
                    "Eight measures on the overview, including order value and customer lifetime value",
                    "Store size compared with revenue",
                    "Order details and processing times by country"
                ],
                impact: [
                    "Computers accounted for 34.62% of $55.76M in sales, followed by home appliances at 19.36%.",
                    "Order volume peaked in 2019 as average processing time continued to fall."
                ],
                completionDate: "March 2025",
                githubUrl: "https://github.com/shareef99997/Global-Electronics-Retail-PowerBI",
                projectUrl: "https://app.powerbi.com/view?r=eyJrIjoiNjE0MDllZDgtMTkyOC00NzM3LTlhNzEtOWRlZmVlNGFjMTZhIiwidCI6IjY3NDM4ODYzLThjOTItNGQ0ZC1iMjAyLTIzNmZjMjNhZDk2MCIsImMiOjl9"
            },
            {
                id: "2",
                title: "Atlas Labs HR Analytics",
                description: "A closer look at employee turnover across 1,470 records, from overtime to years on the job.",
                longDescription: "I linked employee records with performance reviews in Power BI. The report pairs attrition rates with team sizes and lets HR explore where departures clustered by job role, travel frequency and tenure.",
                image: atlasLabWallpaper,
                screenshots: [
                    atlasLabSc1,
                    atlasLabSc2,
                    atlasLabSc3,
                    atlasLabSc4,
                    atlasLabSc5,
                ],
                category: "Power BI",
                categoryIcon: powerbiIcon,
                technologies: ["Power BI", "DAX", "Power Query", "Data Modeling"],
                features: [
                    "DAX measures for active employees and attrition",
                    "Hiring trends by year and department",
                    "Individual review histories and satisfaction scores"
                ],
                impact: [
                    "The dataset recorded 237 departures, an attrition rate of 16.1%.",
                    "Employees working overtime had roughly three times the attrition rate of those who did not."
                ],
                completionDate: "April 2025",
                githubUrl: "https://github.com/shareef99997/Atlas-Lab-HR-Project",
                projectUrl: "https://app.powerbi.com/view?r=eyJrIjoiNDllNGYxZWEtNGZlNS00N2UwLWE1YzEtMGY5NzcwZWU5OWFlIiwidCI6IjY3NDM4ODYzLThjOTItNGQ0ZC1iMjAyLTIzNmZjMjNhZDk2MCIsImMiOjl9&pageName=ReportSection"
            },
            {
                id: "3",
                title: "Motor Insurance Claims Analysis",
                description: "Which types of incidents had the highest fraud rates in a sample of 1,000 US motor claims?",
                longDescription: "I built a star schema around the claims table, linking each claim to its incident type, severity, date and vehicle make. I used DAX to compare the share of claims marked as fraudulent across premium bands and customer tenures.",
                image: motorInsuranceWallpaper,
                screenshots: [
                    motorInsuranceSc1,
                    motorInsuranceSc2,
                    motorInsuranceSc3,
                    motorInsuranceSc4,
                    motorInsuranceSc5,
                    motorInsuranceSc6,
                ],
                category: "Power BI",
                categoryIcon: powerbiIcon,
                technologies: ["Power BI", "DAX", "Power Query", "Data Modeling"],
                features: [
                    "Claim counts and average claim amounts by month",
                    "State map and policyholder profiles",
                    "Vehicle age, make and model comparisons"
                ],
                impact: [
                    "The low-premium group had a 50% fraud rate in this sample, compared with 24.7% overall.",
                    "Single-vehicle collisions had a 29.03% fraud rate. For vehicle theft, it was 8.51%."
                ],
                completionDate: "May 2025",
                githubUrl: "https://github.com/shareef99997/Motor-Insurance-Claims-PowerBI",
                projectUrl: "https://app.powerbi.com/view?r=eyJrIjoiN2Y5YTMwNjctMzM3ZC00MGEwLWJhNTMtNmVmMWVjMjRlOGIwIiwidCI6IjY3NDM4ODYzLThjOTItNGQ0ZC1iMjAyLTIzNmZjMjNhZDk2MCIsImMiOjl9"
            },         
            {
                id: "4",
                title: "Coffee Bean Sales Analytics",
                description: "Which coffee led in units sold, and which earned the most revenue across 10 Saudi cities?",
                longDescription: "I built a single-page Power BI report for 2023 and 2024. Buyers can compare the quantities sold for each coffee origin in each city, then check how those rankings change when measured by revenue.",
                image: coffeeBeanWallpaper,
                screenshots: [
                    coffeeBeanSc1,
                    coffeeBeanSc2,
                    coffeeBeanSc3,
                    coffeeBeanSc4,
                    coffeeBeanSc5,
                    coffeeBeanSc6
                ],
                category: "Power BI",
                categoryIcon: powerbiIcon,
                technologies: ["Power BI", "DAX", "Power Query", "Data Modeling"],
                features: [
                    "Year, city and product filters",
                    "Monthly sales and units sold on the same chart",
                    "Order counts with and without discounts"
                ],
                impact: [
                    "Costa Rican beans led on volume with 4,452 units. Colombian beans led on revenue at $144,780.",
                    "Discounts applied to 371 of 730 orders, or 50.82%."
                ],
                completionDate: "July 2025",
                githubUrl: "https://github.com/shareef99997/Coffee-Bean-Sales-Analytics",
                projectUrl: "https://app.powerbi.com/view?r=eyJrIjoiMmI3ZTg0YTUtZWNmMS00OTQ1LTg3ZjYtMDRmYjdlYzAyY2I5IiwidCI6IjY3NDM4ODYzLThjOTItNGQ0ZC1iMjAyLTIzNmZjMjNhZDk2MCIsImMiOjl9"
            },
            {
                id: "5",
                title: "CRM Sales Analytics",
                description: "A sales pipeline of 8,800 opportunities and two ways to measure the team’s win rate.",
                longDescription: "I built a Power BI report connecting opportunities to accounts, products and sales teams. A sales manager can compare revenue with deal count, see which opportunities are still open and check how long wins and losses took to close.",
                image: crmWallpaper,
                screenshots: [
                    crmSc1,
                    crmSc2,
                    crmSc3,
                    crmSc4,
                ],
                category: "Power BI",
                categoryIcon: powerbiIcon,
                technologies: ["Power BI", "DAX", "Power Query", "Data Modeling"],
                features: [
                    "Deal stages and closing times by outcome",
                    "Agent and client rankings by revenue",
                    "Regional win rates and monthly revenue trends"
                ],
                impact: [
                    "The team won 4,238 deals. That’s 48.16% of all opportunities and 63.15% of the 6,711 closed deals.",
                    "GTXPro contributed $3.51M of the $10.01M in total revenue."
                ],
                completionDate: "August 2025",
                githubUrl: "https://github.com/shareef99997/CRM-Sales-Analytics",
                projectUrl: "https://app.powerbi.com/view?r=eyJrIjoiYjZkZDUzZjctMmFlZS00Y2FhLTkwMzYtNDUwM2EyMmVlY2VmIiwidCI6IjY3NDM4ODYzLThjOTItNGQ0ZC1iMjAyLTIzNmZjMjNhZDk2MCIsImMiOjl9"
            },
            {
                id: "6",
                title: "USA Real Estate Market Analysis",
                description: "How closely do bedroom and bathroom counts track asking prices across 2.2 million US listings?",
                longDescription: "I cleaned more than 2.2 million listings with pandas, then compared prices across states and cities. I plotted price distributions and checked how strongly each property attribute correlated with the asking price.",
                image: usaRealEstateWallpaper,
                screenshots: [
                    usaRealEstateSc1,
                    usaRealEstateSc2,
                    usaRealEstateSc3,
                    usaRealEstateSc4,
                    usaRealEstateSc5,
                    usaRealEstateSc6,
                    usaRealEstateSc7,
                ],
                category: "Python",
                categoryIcon: pythonIcon,
                technologies: ["Python", "pandas", "matplotlib", "seaborn", "Jupyter Notebook"],
                features: [
                    "City and state rankings by mean asking price",
                    "Listing counts by state",
                    "Correlation matrix for price, room counts, lot size and home size"
                ],
                impact: [
                    "Florida led the sample with roughly 250,000 listings, ahead of California and Texas.",
                    "Price had a weak correlation with both bathroom count (0.17) and bedroom count (0.11)."
                ],
                completionDate: "May 2025",
                githubUrl: "https://github.com/shareef99997/USA-Real-Estate-Python-Project",
            },
            {
                id: "7",
                title: "Nobel Prize Analysis",
                description: "How has the age of Nobel laureates changed across award categories since 1901?",
                longDescription: "I calculated each laureate’s age at the time of the award and grouped the results by decade and category. I also compared gender representation, countries of birth and the locations of affiliated institutions through 2023.",
                image: nobelPrizeWallpaper,
                screenshots: [
                    nobelPrizeSc1,
                    nobelPrizeSc2,
                    nobelPrizeSc3,
                    nobelPrizeSc4,
                    nobelPrizeSc5,
                    nobelPrizeSc6,
                    nobelPrizeSc7,
                    nobelPrizeSc8,
                    nobelPrizeSc9,
                    nobelPrizeSc10,
                ],
                category: "Python",
                categoryIcon: pythonIcon,
                technologies: ["Python", "pandas", "seaborn", "matplotlib", "plotly", "Jupyter Notebook"],
                features: [
                    "Age distributions and averages by decade",
                    "Gender trends within each prize category",
                    "Separate rankings for birth countries and institutional affiliations"
                ],
                impact: [
                    "The average age at the time of the award rose from about 54 in the 1950s to 69 in the early 2020s.",
                    "Economics had the oldest recipients on average, while physics had the youngest."
                ],
                completionDate: "May 2025",
                githubUrl: "https://github.com/shareef99997/Nobel-Prize-Python-Project",
            },
            {
                id: "8",
                title: "STC TV Analytics",
                description: "More than a million viewing records, a 60-day forecast and a prototype for recommending what to watch next.",
                longDescription: "I compared audience size and viewing hours by video quality. I then used linear regression to forecast daily watch time and built a recommendation model that finds viewers with similar ratings.",
                image: stcTvWallpaper,
                screenshots: [
                    stcTvSc1,
                    stcTvSc2,
                    stcTvSc3,
                    stcTvSc4,
                    stcTvSc5,
                ],
                category: "Python",
                categoryIcon: pythonIcon,
                technologies: ["Python", "pandas", "matplotlib", "plotly", "scikit-learn", "statsmodels"],
                features: [
                    "SD and HD viewing patterns by audience size and watch time",
                    "Daily watch time forecast for the next two months",
                    "Collaborative filtering with cosine similarity"
                ],
                impact: [
                    "The smaller SD audience watched roughly 268,000 hours, nearly three times the HD total.",
                    "The model projected a decline from roughly 640 to 510 viewing hours a day over 60 days."
                ],
                completionDate: "May 2025",
                githubUrl: "https://github.com/shareef99997/STC-TV-Analytics-Python-Project",
            },
            {
                id: "9",
                title: "World Nations SQL Analysis",
                description: "How do country rankings change when GDP is measured per person?",
                longDescription: "I joined seven MariaDB tables covering 239 countries and territories. After checking the country and region keys, I used SQL to compare economic output, population growth and language use.",
                image: nationsWallpaper,
                screenshots: [
                    nationsSc1,
                    nationsSc2,
                ],
                category: "SQL",
                categoryIcon: sqlIcon,
                technologies: ["SQL", "MariaDB", "DataCamp Datalab"],
                features: [
                    "Roughly 9,500 country statistics records",
                    "Population growth from 1986 to the last available year",
                    "Regional population density and official language counts"
                ],
                impact: [
                    "The US ranked first by total GDP in the dataset. Luxembourg ranked first per person.",
                    "Qatar’s recorded population grew by more than 500% over the period."
                ],
                completionDate: "May 2025",
                githubUrl: "https://github.com/shareef99997/World-Nations-SQL-Project",
            },
            {
                id: "10",
                title: "Netflix Data Analysis",
                description: "How should a catalog count a film produced in several countries?",
                longDescription: "I split comma-separated country values into rows in PostgreSQL so each co-producing country received credit. I also analyzed genres, cast lists, content ratings and release dates.",
                image: netflixWallpaper,
                screenshots: [
                    netflixSc1,
                    netflixSc2,
                ],
                category: "SQL",
                categoryIcon: sqlIcon,
                technologies: ["PostgreSQL", "pgAdmin", "SQL"],
                features: [
                    "Array expansion with string_to_array and unnest",
                    "Common table expressions and window functions",
                    "Checks for titles with missing director credits"
                ],
                impact: [
                    "The United States, India and the UK led the production counts in this catalog.",
                    "TV-MA was the most common maturity rating in the sample."
                ],
                completionDate: "May 2025",
                githubUrl: "https://github.com/shareef99997/Netflix-SQL-Project",
            },
            {
                id: "11",
                title: "Customer Churn Analysis",
                description: "An Excel analysis of which customer groups left a simulated telecom provider most often.",
                longDescription: "I used pivot tables to compare cancellation rates across 6,687 customer accounts. The workbook shows both the number of customers in each age group and the share who left, alongside contract terms, usage and reasons for leaving.",
                image: customerChurnWallpaper,
                screenshots: [
                    customerChurnSc1,
                    customerChurnSc2,
                    customerChurnSc3,
                ],
                category: "Excel",
                categoryIcon: excelIcon,
                technologies: ["Excel", "Pivot Tables", "Slicers", "Conditional Formatting"],
                features: [
                    "Churn rates by contract length and tenure",
                    "State comparisons with conditional formatting",
                    "Breakdown of competitor offers cited by departing customers"
                ],
                impact: [
                    "1,796 customers left, an overall churn rate of 26.86%.",
                    "Churn reached 38.22% among seniors compared with 23% among customers under 30."
                ],
                completionDate: "May 2025",
                githubUrl: "https://github.com/shareef99997/Customer-Churn-Excel-Project",
            },
            {
                id: "12",
                title: "Bike Buyers Dashboard",
                description: "What distinguishes bike buyers from the rest of a 1,000-person sample?",
                longDescription: "I used Excel pivot tables to compare buyers and non-buyers by income, age and commuting distance. Slicers let readers narrow the comparison by region, education and marital status.",
                image: bikesExcelWallpaper,
                screenshots: [
                    bikesExcelSc1,
                    bikesExcelSc2,
                    bikesExcelSc3,
                    bikesExcelSc4,
                ],
                category: "Excel",
                categoryIcon: excelIcon,
                technologies: ["Excel", "Pivot Tables", "Slicers", "Conditional Formatting"],
                features: [
                    "Average income by gender and purchase decision",
                    "Purchases by age group and individual age",
                    "Commute distance grouped into mileage bands"
                ],
                impact: [
                    "481 of the 1,000 people in the sample bought a bike.",
                    "The middle-aged group accounted for 375 of those 481 purchases."
                ],
                completionDate: "May 2025",
                githubUrl: "https://github.com/shareef99997/Bike-Buyers-Excel-Dashboard",
            },
            {
                id: "13",
                title: "Semsar - Home Services App",
                description: "A Flutter app for choosing a home service provider, booking a visit and tracking the order.",
                longDescription: "I built a mobile booking flow that brings provider availability, dates and service locations into one place. Customers can select a worker, set the address on a map and follow the booking after checkout.",
                image: semsarWallpaper,
                screenshots: [
                    semsarSc1,
                    semsarSc2,
                    semsarSc3,
                    semsarSc4,
                    semsarSc5,
                    semsarSc6,
                ],
                category: "Software Development",
                categoryLabel: "Flutter",
                categoryIcon: flutterIcon,
                technologies: ["Flutter", "Dart", "Firebase", "Google Maps API"],
                features: [
                    "Service categories covering home care, repairs and personal services",
                    "Provider ratings and appointment scheduling",
                    "Firebase accounts and Google Maps location selection"
                ],
                impact: [
                    "Customers can compare available providers for their chosen day before booking.",
                    "The order screen keeps the appointment details and current status together."
                ],
                completionDate: "March 2023",
                githubUrl: "https://github.com/shareef99997/SEMSAR",
            },
            {
                id: "14",
                title: "Drip-Store - E-commerce App",
                description: "A mobile storefront that carries shoppers from product discovery to delivery tracking.",
                longDescription: "I built the Flutter shopping flow around a searchable catalog, saved products and a cart that supports multiple items. I used Firebase for accounts and Google Maps for delivery locations.",
                image: dripStoreWallpaper,
                screenshots: [
                    dripStoreSc1,
                    dripStoreSc2,
                    dripStoreSc3,
                    dripStoreSc4,
                    dripStoreSc5,
                ],
                category: "Software Development",
                categoryLabel: "Flutter",
                categoryIcon: flutterIcon,
                technologies: ["Flutter", "Dart", "Firebase", "Google Maps API"],
                features: [
                    "Product and brand browsing with a wishlist",
                    "Cart editing and checkout with multiple payment options",
                    "Social sign-in, saved addresses and order history"
                ],
                impact: [
                    "Returning shoppers can reuse a saved delivery location at checkout.",
                    "Customers can revisit orders to check their status or edit details."
                ],
                completionDate: "January 2024",
                githubUrl: "https://github.com/shareef99997/drip",
            },         
            {
                id: "15",
                title: "26 Ideas - Digital Marketing Agency",
                description: "A multilingual React site for a Saudi agency’s technology services, products and articles.",
                longDescription: "I built responsive pages for 26 Ideas with right-to-left Arabic navigation. I organized the site around what prospective clients need to see before contacting the team, from services and products to articles and company information.",
                image: ideasWallpaper,
                screenshots: [
                    ideasSc1,
                    ideasSc2,
                    ideasSc3,
                    ideasSc4,
                ],
                category: "Software Development",
                categoryLabel: "React",
                categoryIcon: reactIcon,
                technologies: ["React", "SEO Optimization"],
                features: [
                    "Language switching and right-to-left layouts",
                    "Article categories and page metadata for search",
                    "Contact form and direct WhatsApp link"
                ],
                impact: [
                    "Potential clients can explore services and reach the team directly from the site.",
                    "Job seekers have a separate route to the careers section."
                ],
                completionDate: "June 2024",
                githubUrl: "https://github.com/shareef99997/26-ideas",
                projectUrl: "https://it.26ideas.sa/"
            },
            {
                id: "16",
                title: "House Idea Real Estate",
                description: "An Arabic and English property showcase for a Saudi real estate marketing agency.",
                longDescription: "I built a React site for House Idea that connects a filterable project gallery with the agency’s services. I gave prospective buyers a way to register interest and reach the team while browsing properties.",
                image: realEstateWallpaper,
                screenshots: [
                    realEstateSc1,
                    realEstateSc2,
                    realEstateSc3,
                ],
                category: "Software Development",
                categoryLabel: "React",
                categoryIcon: reactIcon,
                technologies: ["React", "SEO Optimization"],
                features: [
                    "Responsive project gallery with filters",
                    "Arabic and English navigation",
                    "Interest form and WhatsApp contact"
                ],
                impact: [
                    "Visitors can narrow the gallery to relevant projects and register their interest.",
                    "The header keeps language switching and contact details available across pages."
                ],
                completionDate: "July 2024",
                githubUrl: "https://github.com/shareef99997/house-idea",
                projectUrl: "https://fekratmanzel.com/"
            }
        ]
    },
    ar: {
        categories: [
            { name: "الكل", icon: filtterIcon },
            { name: "Power BI", icon: powerbiIcon },
            { name: "SQL", icon: sqlIcon },
            { name: "Python", icon: pythonIcon },
            { name: "Excel", icon: excelIcon },
            { name: "تطوير البرمجيات", icon: codeIcon }
        ],
        projects: [
            {
                id: "1",
                title: "تحليل أداء مبيعات الإلكترونيات العالمية",
                description: "باع متجر إلكترونيات نحو 198 ألف وحدة. ما المنتجات التي حققت أعلى الإيرادات؟",
                longDescription: "ربطت بيانات المبيعات بالمنتجات والفروع والعملاء في نموذج واحد في Power BI. يستطيع مدير المبيعات تتبّع التغيّر في الإيرادات حتى فئة المنتج، ومقارنة أداء الفروع، ومراجعة سرعة تجهيز الطلبات.",
                image: globalElectronicsWallpaper,
                screenshots: [
                    globalElectronicsSc1,
                    globalElectronicsSc2,
                    globalElectronicsSc3,
                    globalElectronicsSc4,
                    globalElectronicsSc5,
                    globalElectronicsSc6,
                ],
                category: "Power BI",
                categoryIcon: powerbiIcon,
                technologies: ["Power BI", "DAX", "Power Query", "نمذجة البيانات"],
                features: [
                    "ثمانية مؤشرات في صفحة الملخص، منها متوسط قيمة الطلب والقيمة الدائمة للعميل",
                    "مقارنة مساحة كل فرع بإيراداته",
                    "تفاصيل الطلبات ومدة تجهيزها حسب الدولة"
                ],
                impact: [
                    "استحوذت أجهزة الحاسوب على 34.62% من إجمالي مبيعات بلغ 55.76 مليون دولار، تلتها الأجهزة المنزلية بنسبة 19.36%.",
                    "بلغ عدد الطلبات ذروته في 2019 مع استمرار انخفاض متوسط مدة تجهيز الطلب."
                ],
                completionDate: "مارس 2025",
                githubUrl: "https://github.com/shareef99997/Global-Electronics-Retail-PowerBI",
                projectUrl: "https://app.powerbi.com/view?r=eyJrIjoiNjE0MDllZDgtMTkyOC00NzM3LTlhNzEtOWRlZmVlNGFjMTZhIiwidCI6IjY3NDM4ODYzLThjOTItNGQ0ZC1iMjAyLTIzNmZjMjNhZDk2MCIsImMiOjl9"
            },
            {
                id: "2",
                title: "تحليل الموارد البشرية في Atlas Labs",
                description: "تحليل مغادرة الموظفين للعمل بحسب ساعات العمل الإضافية وسنوات الخدمة في عينة من 1,470 موظفًا.",
                longDescription: "ربطت سجلات الموظفين بتقييمات الأداء في Power BI. يعرض التقرير معدلات المغادرة إلى جانب أعداد الموظفين ويتيح لفريق الموارد البشرية مقارنة النتائج حسب المسمى الوظيفي وتكرار السفر ومدة الخدمة.",
                image: atlasLabWallpaper,
                screenshots: [
                    atlasLabSc1,
                    atlasLabSc2,
                    atlasLabSc3,
                    atlasLabSc4,
                    atlasLabSc5,
                ],
                category: "Power BI",
                categoryIcon: powerbiIcon,
                technologies: ["Power BI", "DAX", "Power Query", "نمذجة البيانات"],
                features: [
                    "مقاييس بلغة DAX لحساب عدد الموظفين على رأس العمل ومعدل المغادرة",
                    "اتجاهات التوظيف حسب السنة والقسم",
                    "سجل تقييمات الأداء والرضا الوظيفي لكل موظف"
                ],
                impact: [
                    "غادر العمل 237 موظفًا، أي 16.1% من العينة.",
                    "بلغ معدل المغادرة لدى من يعملون ساعات إضافية نحو ثلاثة أضعاف المعدل لدى بقية الموظفين."
                ],
                completionDate: "أبريل 2025",
                githubUrl: "https://github.com/shareef99997/Atlas-Lab-HR-Project",
                projectUrl: "https://app.powerbi.com/view?r=eyJrIjoiNDllNGYxZWEtNGZlNS00N2UwLWE1YzEtMGY5NzcwZWU5OWFlIiwidCI6IjY3NDM4ODYzLThjOTItNGQ0ZC1iMjAyLTIzNmZjMjNhZDk2MCIsImMiOjl9&pageName=ReportSection"
            },
            {
                id: "3",
                title: "تحليل مطالبات التأمين على السيارات",
                description: "ما أنواع الحوادث التي سجّلت أعلى نسب الاحتيال في عيّنة من ألف مطالبة تأمين على المركبات في الولايات المتحدة؟",
                longDescription: "صمّمت نموذج بيانات نجميًا يتوسطه جدول المطالبات ويربط كل مطالبة بنوع الحادث وشدّته وتاريخه والشركة المصنّعة للمركبة. استخدمت DAX لمقارنة نسب المطالبات المصنّفة احتيالية حسب قيمة قسط التأمين ومدة تعامل العميل مع الشركة.",
                image: motorInsuranceWallpaper,
                screenshots: [
                    motorInsuranceSc1,
                    motorInsuranceSc2,
                    motorInsuranceSc3,
                    motorInsuranceSc4,
                    motorInsuranceSc5,
                    motorInsuranceSc6,
                ],
                category: "Power BI",
                categoryIcon: powerbiIcon,
                technologies: ["Power BI", "DAX", "Power Query", "نمذجة البيانات"],
                features: [
                    "عدد المطالبات ومتوسط قيمتها حسب الشهر",
                    "خريطة المطالبات حسب الولاية وبيانات حاملي الوثائق",
                    "مقارنة المركبات حسب العمر والشركة المصنّعة والطراز"
                ],
                impact: [
                    "بلغت نسبة المطالبات المصنّفة احتيالية 50% في شريحة الأقساط المنخفضة، مقابل 24.7% في العينة كاملة.",
                    "بلغت النسبة 29.03% في حوادث المركبة الواحدة و8.51% في حالات سرقة المركبات."
                ],
                completionDate: "مايو 2025",
                githubUrl: "https://github.com/shareef99997/Motor-Insurance-Claims-PowerBI",
                projectUrl: "https://app.powerbi.com/view?r=eyJrIjoiN2Y5YTMwNjctMzM3ZC00MGEwLWJhNTMtNmVmMWVjMjRlOGIwIiwidCI6IjY3NDM4ODYzLThjOTItNGQ0ZC1iMjAyLTIzNmZjMjNhZDk2MCIsImMiOjl9"
            },
            {
                id: "4",
                title: "تحليل مبيعات حبوب القهوة",
                description: "أي أنواع البن تصدّر المبيعات بالكمية وأيها حقق أعلى الإيرادات في عشر مدن سعودية؟",
                longDescription: "صمّمت تقريرًا من صفحة واحدة في Power BI لمبيعات عامي 2023 و2024. يمكن لفريق المشتريات مقارنة الكميات المباعة حسب بلد منشأ البن في كل مدينة، ثم مراجعة ترتيب الأصناف حسب الإيرادات.",
                image: coffeeBeanWallpaper,
                screenshots: [
                    coffeeBeanSc1,
                    coffeeBeanSc2,
                    coffeeBeanSc3,
                    coffeeBeanSc4,
                    coffeeBeanSc5,
                    coffeeBeanSc6
                ],
                category: "Power BI",
                categoryIcon: powerbiIcon,
                technologies: ["Power BI", "DAX", "Power Query", "نمذجة البيانات"],
                features: [
                    "تصفية النتائج حسب السنة والمدينة والمنتج",
                    "مقارنة قيمة المبيعات الشهرية بعدد الوحدات المباعة",
                    "عدد الطلبات التي شملها خصم وتلك التي بيعت بالسعر الكامل"
                ],
                impact: [
                    "تصدّر البن الكوستاريكي المبيعات بالكمية بواقع 4,452 وحدة، بينما حقق البن الكولومبي أعلى إيرادات بقيمة 144,780 دولارًا.",
                    "شملت الخصومات 371 طلبًا من أصل 730، أي 50.82% من الطلبات."
                ],
                completionDate: "يوليو 2025",
                githubUrl: "https://github.com/shareef99997/Coffee-Bean-Sales-Analytics",
                projectUrl: "https://app.powerbi.com/view?r=eyJrIjoiMmI3ZTg0YTUtZWNmMS00OTQ1LTg3ZjYtMDRmYjdlYzAyY2I5IiwidCI6IjY3NDM4ODYzLThjOTItNGQ0ZC1iMjAyLTIzNmZjMjNhZDk2MCIsImMiOjl9"
            },            
            {
                id: "5",
                title: "تحليل مبيعات العملاء (CRM)",
                description: "تحليل 8,800 فرصة بيعية ومقارنة طريقتين لحساب نسبة الفوز بالصفقات.",
                longDescription: "بنيت تقريرًا في Power BI يربط الفرص البيعية بالعملاء والمنتجات وفرق المبيعات. يستطيع مدير المبيعات مقارنة الإيرادات بعدد الصفقات، ومراجعة الفرص المفتوحة، وقياس المدة التي استغرقها إغلاق الصفقات الرابحة والخاسرة.",
                image: crmWallpaper,
                screenshots: [
                    crmSc1,
                    crmSc2,
                    crmSc3,
                    crmSc4,
                ],
                category: "Power BI",
                categoryIcon: powerbiIcon,
                technologies: ["Power BI", "DAX", "Power Query", "نمذجة البيانات"],
                features: [
                    "مراحل البيع ومدة الإغلاق حسب النتيجة",
                    "ترتيب مندوبي المبيعات والعملاء حسب الإيرادات",
                    "نسب الفوز حسب المنطقة وتغيّر الإيرادات شهريًا"
                ],
                impact: [
                    "ربح الفريق 4,238 صفقة، أي 48.16% من جميع الفرص و63.15% من أصل 6,711 صفقة مغلقة.",
                    "حقق منتج GTXPro إيرادات بقيمة 3.51 مليون دولار من إجمالي 10.01 مليون دولار."
                ],
                completionDate: "أغسطس 2025",
                githubUrl: "https://github.com/shareef99997/CRM-Sales-Analytics",
                projectUrl: "https://app.powerbi.com/view?r=eyJrIjoiYjZkZDUzZjctMmFlZS00Y2FhLTkwMzYtNDUwM2EyMmVlY2VmIiwidCI6IjY3NDM4ODYzLThjOTItNGQ0ZC1iMjAyLTIzNmZjMjNhZDk2MCIsImMiOjl9"
            },
            {
                id: "6",
                title: "تحليل سوق العقارات في الولايات المتحدة",
                description: "ما مدى ارتباط أسعار العقارات بعدد غرف النوم والحمّامات في 2.2 مليون إعلان أمريكي؟",
                longDescription: "نظّفت بيانات أكثر من 2.2 مليون إعلان عقاري باستخدام pandas، ثم قارنت الأسعار بين الولايات والمدن. رسمت توزيع الأسعار وحسبت معامل الارتباط بين كل خاصية من خصائص العقار وسعر العرض.",
                image: usaRealEstateWallpaper,
                screenshots: [
                    usaRealEstateSc1,
                    usaRealEstateSc2,
                    usaRealEstateSc3,
                    usaRealEstateSc4,
                    usaRealEstateSc5,
                    usaRealEstateSc6,
                    usaRealEstateSc7,
                ],
                category: "Python",
                categoryIcon: pythonIcon,
                technologies: ["Python", "pandas", "matplotlib", "seaborn", "Jupyter Notebook"],
                features: [
                    "ترتيب الولايات والمدن حسب متوسط سعر العرض",
                    "عدد الإعلانات في كل ولاية",
                    "مصفوفة ارتباط للسعر وعدد الغرف ومساحة الأرض والمنزل"
                ],
                impact: [
                    "تصدّرت فلوريدا العينة بنحو 250 ألف إعلان، تلتها كاليفورنيا ثم تكساس.",
                    "كان ارتباط السعر ضعيفًا بعدد الحمّامات (0.17) وعدد غرف النوم (0.11)."
                ],
                completionDate: "مايو 2025",
                githubUrl: "https://github.com/shareef99997/USA-Real-Estate-Python-Project",
            },
            {
                id: "7",
                title: "تحليل جوائز نوبل",
                description: "كيف تغيّرت أعمار الفائزين بجائزة نوبل في مختلف فروع الجائزة منذ عام 1901؟",
                longDescription: "حسبت عمر كل فائز عند حصوله على الجائزة وجمّعت النتائج حسب العقد وفئة الجائزة. وشملت المقارنة توزيع الفائزين حسب الجنس وبلد الميلاد ومقرّ المؤسسة التي ينتمون إليها حتى عام 2023.",
                image: nobelPrizeWallpaper,
                screenshots: [
                    nobelPrizeSc1,
                    nobelPrizeSc2,
                    nobelPrizeSc3,
                    nobelPrizeSc4,
                    nobelPrizeSc5,
                    nobelPrizeSc6,
                    nobelPrizeSc7,
                    nobelPrizeSc8,
                    nobelPrizeSc9,
                    nobelPrizeSc10,
                ],
                category: "Python",
                categoryIcon: pythonIcon,
                technologies: ["Python", "pandas", "seaborn", "matplotlib", "plotly", "Jupyter Notebook"],
                features: [
                    "توزيع الأعمار ومتوسطها في كل عقد",
                    "تغيّر تمثيل النساء والرجال حسب فرع الجائزة",
                    "ترتيب مستقل لبلدان الميلاد ومقارّ المؤسسات"
                ],
                impact: [
                    "ارتفع متوسط العمر عند الفوز من نحو 54 عامًا في خمسينيات القرن الماضي إلى 69 عامًا في بداية عشرينيات هذا القرن.",
                    "سجّل الفائزون في الاقتصاد أعلى متوسط عمر، وسجّل الفائزون في الفيزياء أدناه."
                ],
                completionDate: "مايو 2025",
                githubUrl: "https://github.com/shareef99997/Nobel-Prize-Python-Project",
            },
            {
                id: "8",
                title: "تحليل STC TV",
                description: "تحليل أكثر من مليون سجل مشاهدة للتنبؤ بالطلب على مدى 60 يومًا واقتراح محتوى لكل مشاهد.",
                longDescription: "قارنت أعداد المشاهدين وساعات المشاهدة حسب جودة البث. استخدمت الانحدار الخطي لتوقّع مدة المشاهدة اليومية، وبنيت نموذج توصية يبحث عن مشاهدين تتشابه تقييماتهم.",
                image: stcTvWallpaper,
                screenshots: [
                    stcTvSc1,
                    stcTvSc2,
                    stcTvSc3,
                    stcTvSc4,
                    stcTvSc5,
                ],
                category: "Python",
                categoryIcon: pythonIcon,
                technologies: ["Python", "pandas", "matplotlib", "plotly", "scikit-learn", "statsmodels"],
                features: [
                    "مقارنة عدد المشاهدين ومدة المشاهدة بين البث العادي وعالي الدقة",
                    "توقع ساعات المشاهدة اليومية للشهرين التاليين",
                    "نظام توصية بالتصفية التعاونية وقياس التشابه بجيب التمام"
                ],
                impact: [
                    "سجّل جمهور البث العادي نحو 268 ألف ساعة مشاهدة رغم قلة عدده، وهو ما يقارب ثلاثة أضعاف ساعات المشاهدة عالية الدقة.",
                    "توقّع النموذج تراجع المشاهدة من نحو 640 إلى 510 ساعات يوميًا خلال 60 يومًا."
                ],
                completionDate: "مايو 2025",
                githubUrl: "https://github.com/shareef99997/STC-TV-Analytics-Python-Project",
            },
            {
                id: "9",
                title: "تحليل دول العالم باستخدام SQL",
                description: "كيف يتغيّر ترتيب الدول عند احتساب نصيب الفرد من الناتج المحلي الإجمالي؟",
                longDescription: "ربطت سبعة جداول في MariaDB تغطي 239 دولة وإقليمًا. تحقّقت من مفاتيح الربط بين الدول والمناطق، ثم استخدمت SQL لمقارنة الناتج المحلي والنمو السكاني واللغات المستخدمة.",
                image: nationsWallpaper,
                screenshots: [
                    nationsSc1,
                    nationsSc2,
                ],
                category: "SQL",
                categoryIcon: sqlIcon,
                technologies: ["SQL", "MariaDB", "DataCamp Datalab"],
                features: [
                    "تحليل نحو 9,500 سجل من إحصاءات الدول",
                    "حساب النمو السكاني من 1986 إلى آخر سنة متاحة",
                    "الكثافة السكانية حسب المنطقة وعدد اللغات الرسمية"
                ],
                impact: [
                    "تصدّرت الولايات المتحدة البيانات من حيث إجمالي الناتج المحلي، وتصدّرت لوكسمبورغ من حيث نصيب الفرد.",
                    "زاد عدد سكان قطر المسجّل بأكثر من 500% خلال فترة الدراسة."
                ],
                completionDate: "مايو 2025",
                githubUrl: "https://github.com/shareef99997/World-Nations-SQL-Project",
            },
            {
                id: "10",
                title: "تحليل Netflix باستخدام SQL",
                description: "كيف نحتسب في إحصاءات المكتبة فيلمًا اشتركت عدة دول في إنتاجه؟",
                longDescription: "استخدمت PostgreSQL لفصل أسماء الدول الواردة في حقل واحد إلى صفوف مستقلة بحيث يُحتسب الفيلم لكل دولة شاركت في إنتاجه. وحلّلت أيضًا أنواع المحتوى وأسماء الممثلين والتصنيفات العمرية وتواريخ الإصدار.",
                image: netflixWallpaper,
                screenshots: [
                    netflixSc1,
                    netflixSc2,
                ],
                category: "SQL",
                categoryIcon: sqlIcon,
                technologies: ["PostgreSQL", "pgAdmin", "SQL"],
                features: [
                    "فصل القيم باستخدام دالّتَي string_to_array وunnest",
                    "تعبيرات الجداول المشتركة ودوال النوافذ",
                    "تحديد الأعمال التي تفتقر إلى بيانات المخرج"
                ],
                impact: [
                    "تصدّرت الولايات المتحدة والهند والمملكة المتحدة عدد الأعمال المنتجة في هذه المكتبة.",
                    "كان التصنيف العمري TV-MA الأكثر شيوعًا في العينة."
                ],
                completionDate: "مايو 2025",
                githubUrl: "https://github.com/shareef99997/Netflix-SQL-Project",
            },
            {
                id: "11",
                title: "تحليل تناقص العملاء في شركة الاتصالات",
                description: "تحليل شرائح العملاء الأكثر إلغاءً للاشتراك لدى شركة اتصالات افتراضية باستخدام Excel.",
                longDescription: "استخدمت الجداول المحورية لمقارنة معدلات إلغاء الاشتراك في 6,687 حسابًا. يعرض الملف عدد العملاء في كل فئة عمرية ونسبة المغادرين منها إلى جانب مدة العقد وحجم الاستهلاك وأسباب الإلغاء.",
                image: customerChurnWallpaper,
                screenshots: [
                    customerChurnSc1,
                    customerChurnSc2,
                    customerChurnSc3,
                ],
                category: "Excel",
                categoryIcon: excelIcon,
                technologies: ["Excel", "جداول محورية", "فواصل", "تنسيق مشروط"],
                features: [
                    "نسبة الإلغاء حسب مدة العقد وفترة الاشتراك",
                    "مقارنة الولايات باستخدام التنسيق الشرطي",
                    "تفصيل عروض المنافسين التي ذكرها العملاء عند المغادرة"
                ],
                impact: [
                    "ألغى 1,796 عميلًا اشتراكهم، أي 26.86% من إجمالي العملاء.",
                    "بلغت نسبة الإلغاء 38.22% بين كبار السن مقابل 23% لمن تقل أعمارهم عن 30 عامًا."
                ],
                completionDate: "مايو 2025",
                githubUrl: "https://github.com/shareef99997/Customer-Churn-Excel-Project",
            },
            {
                id: "12",
                title: "لوحة قياس مشتري الدراجات",
                description: "ما الذي يميّز مشتري الدراجات عن بقية المشاركين في عيّنة من ألف شخص؟",
                longDescription: "استخدمت الجداول المحورية في Excel لمقارنة من اشتروا دراجة بمن لم يشتروا حسب الدخل والعمر ومسافة التنقل. ويمكن تضييق نطاق المقارنة حسب المنطقة والتعليم والحالة الاجتماعية.",
                image: bikesExcelWallpaper,
                screenshots: [
                    bikesExcelSc1,
                    bikesExcelSc2,
                    bikesExcelSc3,
                    bikesExcelSc4,
                ],
                category: "Excel",
                categoryIcon: excelIcon,
                technologies: ["Excel", "جداول محورية", "فواصل", "تنسيق مشروط"],
                features: [
                    "متوسط الدخل حسب الجنس وقرار الشراء",
                    "عدد المشتريات حسب العمر والفئة العمرية",
                    "تجميع مسافات التنقل ضمن فئات بالأميال"
                ],
                impact: [
                    "من بين ألف مشارك في العيّنة، اشترى 481 شخصًا دراجة.",
                    "استحوذت الفئة متوسطة العمر على 375 عملية شراء من أصل 481."
                ],
                completionDate: "مايو 2025",
                githubUrl: "https://github.com/shareef99997/Bike-Buyers-Excel-Dashboard",
            },
            {
                id: "13",
                title: "تطبيق سمسار - سوق الخدمات المنزلية",
                description: "تطبيق لحجز الخدمات المنزلية يتيح اختيار مقدم الخدمة وتحديد الموعد ومتابعة الطلب.",
                longDescription: "طوّرت تجربة الحجز في Flutter لتجمع بين مواعيد مقدمي الخدمات وموقع الزيارة. يختار العميل مقدم الخدمة ويحدّد العنوان على الخريطة، ثم يتابع حالة الحجز بعد الدفع.",
                image: semsarWallpaper,
                screenshots: [
                    semsarSc1,
                    semsarSc2,
                    semsarSc3,
                    semsarSc4,
                    semsarSc5,
                    semsarSc6,
                ],
                category: "تطوير البرمجيات",
                categoryLabel: "Flutter",
                categoryIcon: flutterIcon,
                technologies: ["Flutter", "Dart", "Firebase", "Google Maps API"],
                features: [
                    "خدمات منزلية وصيانة وعناية شخصية",
                    "تقييمات مقدمي الخدمات وجدولة المواعيد",
                    "حسابات عبر Firebase واختيار الموقع عبر خرائط Google"
                ],
                impact: [
                    "يستطيع العميل مقارنة مقدمي الخدمات المتاحين في اليوم الذي يختاره قبل إتمام الحجز.",
                    "تجمع شاشة الطلب بين تفاصيل الموعد وحالة الحجز الحالية."
                ],
                completionDate: "مارس 2023",
                githubUrl: "https://github.com/shareef99997/SEMSAR",
            },
            {
                id: "14",
                title: "تطبيق Drip-Store - متجر إلكتروني",
                description: "متجر على الجوال يتيح البحث عن المنتجات وشراءها ومتابعة توصيل الطلبات.",
                longDescription: "طوّرت واجهات التسوق في Flutter لتمكين المستخدم من البحث في المنتجات وحفظ المفضّل منها وجمع عدة أصناف في سلّة واحدة. واستخدمت Firebase لإدارة الحسابات وخرائط Google لتحديد مواقع التوصيل.",
                image: dripStoreWallpaper,
                screenshots: [
                    dripStoreSc1,
                    dripStoreSc2,
                    dripStoreSc3,
                    dripStoreSc4,
                    dripStoreSc5,
                ],
                category: "تطوير البرمجيات",
                categoryLabel: "Flutter",
                categoryIcon: flutterIcon,
                technologies: ["Flutter", "Dart", "Firebase", "Google Maps API"],
                features: [
                    "تصفّح المنتجات والعلامات التجارية وحفظ المفضلة",
                    "تعديل السلّة وإتمام الشراء بعدة وسائل دفع",
                    "تسجيل الدخول بحسابات التواصل الاجتماعي والعناوين المحفوظة وسجل الطلبات"
                ],
                impact: [
                    "يمكن للعميل استخدام عنوان توصيل محفوظ عند الشراء مرة أخرى.",
                    "يستطيع العميل الرجوع إلى طلباته لمتابعة حالتها أو تعديل تفاصيلها."
                ],
                completionDate: "يناير 2024",
                githubUrl: "https://github.com/shareef99997/drip",
            },
            {
                id: "15",
                title: "26 Ideas - وكالة التسويق الرقمي",
                description: "موقع متعدد اللغات يعرض الخدمات التقنية والمنتجات والمقالات لوكالة سعودية.",
                longDescription: "طوّرت صفحات متجاوبة لوكالة 26 Ideas باستخدام React مع دعم التصفّح بالعربية من اليمين إلى اليسار. نظّمت المحتوى ليجد العميل الخدمات والمنتجات والمقالات ومعلومات الشركة قبل التواصل مع الفريق.",
                image: ideasWallpaper,
                screenshots: [
                    ideasSc1,
                    ideasSc2,
                    ideasSc3,
                    ideasSc4,
                ],
                category: "تطوير البرمجيات",
                categoryLabel: "React",
                categoryIcon: reactIcon,
                technologies: ["React", "SEO"],
                features: [
                    "التبديل بين اللغات ودعم اتجاه الكتابة بالعربية",
                    "تصنيف مقالات المدونة وإعداد بيانات الصفحات لمحركات البحث",
                    "نموذج تواصل ورابط مباشر إلى واتساب"
                ],
                impact: [
                    "يمكن للعملاء تصفّح الخدمات ومراسلة الفريق من الموقع مباشرة.",
                    "للباحثين عن عمل مسار مستقل للوصول إلى قسم التوظيف."
                ],
                completionDate: "يونيو 2024",
                githubUrl: "https://github.com/shareef99997/26-ideas",
                projectUrl: "https://it.26ideas.sa/"
            },
            {
                id: "16",
                title: "فكرة منزل للتسويق العقاري",
                description: "موقع بالعربية والإنجليزية لعرض المشاريع العقارية لشركة تسويق سعودية.",
                longDescription: "طوّرت موقع فكرة منزل العقارية باستخدام React وربطت معرض المشاريع بخدمات الشركة. وأتحت للمشترين المحتملين تسجيل اهتمامهم والتواصل مع الفريق أثناء تصفّح العقارات.",
                image: realEstateWallpaper,
                screenshots: [
                    realEstateSc1,
                    realEstateSc2,
                    realEstateSc3,
                ],
                category: "تطوير البرمجيات",
                categoryLabel: "React",
                categoryIcon: reactIcon,
                technologies: ["React","SEO"],
                features: [
                    "معرض مشاريع متجاوب مع خيارات للتصفية",
                    "تصفّح بالعربية والإنجليزية",
                    "نموذج تسجيل اهتمام وتواصل عبر واتساب"
                ],
                impact: [
                    "يستطيع الزائر حصر المعرض في المشاريع التي تناسبه وتسجيل اهتمامه بها.",
                    "تظلّ خيارات اللغة وبيانات التواصل متاحة في ترويسة الصفحات."
                ],
                completionDate: "يوليو 2024",
                githubUrl: "https://github.com/shareef99997/house-idea",
                projectUrl: "https://fekratmanzel.com/"
            }
        ]
    }
};

export const useProjectsData = () => {
    const { language } = useLanguage();
    return projectsData[language] as { categories: { name: string; icon: string }[]; projects: Project[] };
};
