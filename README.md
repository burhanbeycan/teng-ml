# 🔋 TENG Machine Learning Platform

**Predict Triboelectric Nanogenerator Performance Without Experiments**

[![Live Demo](https://img.shields.io/badge/Demo-Live-success)](https://yourusername.github.io/teng-ml-platform/)
[![Materials](https://img.shields.io/badge/Materials-14-blue)](teng_database.xlsx)
[![Descriptors](https://img.shields.io/badge/Descriptors-81-purple)](teng_database.xlsx)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## 🎯 Overview

This platform enables researchers to **predict TENG performance without experiments** using machine learning trained on comprehensive material and device descriptors. By adjusting material properties and device parameters, you can explore the design space and optimize TENG performance before synthesis.

**Live Website:** [https://yourusername.github.io/teng-ml-platform/](https://yourusername.github.io/teng-ml-platform/)

---

## ✨ Features

### ⚡ Performance Predictor
- Adjust 8 material/device parameters via interactive sliders
- Real-time ML predictions for Voc, Isc, Power, Energy
- CAMX preset button for quick testing
- Animated results display

### 📊 Material Database
- Browse 14 TENG materials with complete characterization
- **Pagination system** (10 materials per page)
- Sortable table with all key properties
- Database statistics and insights

### 🔬 CAMX Research Integration
- Waste-derived CA-MXene composites
- 4.6× performance improvement showcase
- Covalent bonding vs physical blending
- Publication details and highlights

### ℹ️ About Section
- **Card-based design** with 6 information sections
- Purpose, Current Database, ML Models
- Research Team, Key References, Future Development
- Clear instructions for adding materials

---

## 🚀 Quick Start

### For Users (No Coding!)

**1. Visit the Website**
```
https://yourusername.github.io/teng-ml-platform/
```

**2. Predict Performance**
- Adjust sliders for material properties
- Click "Predict Performance"
- View real-time predictions

**3. Browse Database**
- Click "Material Database" tab
- Use Previous/Next buttons to navigate
- View database statistics

**4. Add Your Materials**
- Download `teng_database.xlsx` from GitHub
- Add new materials (rows) in Excel
- Upload back to GitHub
- Website automatically updates!

---

## 📊 Current Database

### Materials: 14 (Expandable to 100+)

**CAMX Research (4 materials):**
- CA pristine: 90 V, 0.35 W/m²
- CAMX_a 70μm: 200 V, 1.20 W/m²
- CAMX_b 90μm: 220 V, 1.40 W/m²
- CAMX optimized: 240 V, 1.60 W/m²

**Xu et al. 2025 (10 materials):**
- PTFE, PI, PVDF, PC, PP, PVC, PDMS pristine
- PTFE-Ag 7%, PTFE-Al 5%, PTFE-F 3%

### Descriptors: 81 (Expandable to 200+)

**Categories:**
- Material properties (10): Polymer, filler, loading, thickness, dielectric, etc.
- RDKit descriptors (60): Molecular weight, LogP, TPSA, Chi indices, etc.
- Device parameters (8): Frequency, force, contact area, etc.
- Performance metrics (3): Voc, Isc, Power density

---

## 🤖 Machine Learning Models

### Algorithms
- Random Forest Regressor
- Gradient Boosting Regressor

### Targets
- Open Circuit Voltage (Voc)
- Short Circuit Current (Isc)
- Power Density (W/m²)
- Energy Density (J/cm²)

### Current Performance
- **Isc: R² = 0.90** ✅ (Excellent!)
- **Power: R² = 0.64** (Good)
- **Voc: R² = 0.07** (Improving with more data)
- **Energy: R² = 0.40** (Improving with more data)

### Target Performance
- **All metrics: R² > 0.90** with 50+ materials

---

## 📝 How to Add Materials

### Method: Edit Excel in GitHub (Permanent)

**Step 1:** Go to this GitHub repository

**Step 2:** Click on `teng_database.xlsx`

**Step 3:** Download the file

**Step 4:** Open in Excel and add new materials:

| Column | Description | Example |
|--------|-------------|---------|
| ID | Unique identifier | CAMX_005 |
| Name | Material name | CAMX_c 100μm |
| Polymer | Polymer type | CA |
| Filler | Nanofiller type | MXene |
| Loading | Filler loading (%) | 7 |
| Thickness | Film thickness (μm) | 100 |
| Voc | Open circuit voltage (V) | 230 |
| Isc | Short circuit current (μA) | 13.5 |
| Power | Power density (W/m²) | 1.45 |
| Ref | Reference | CAMX 2025 |

**Step 5:** Upload the updated file back to GitHub

**Step 6:** Commit changes

**Step 7:** Website automatically uses the new data! ✅

**No coding required - just edit Excel and upload!** 📊

---

## 🎓 Research Team

**Burhan Beycan**  
PhD Candidate  
Materials Engineering, METU  
[Email] | [ORCID] | [Google Scholar]

**Prof. Husnu Emrah Unalan**  
Supervisor  
Metallurgical and Materials Engineering, METU  
[Google Scholar](https://scholar.google.com/citations?user=d02BW-IAAAAJ)

---

## 📚 Key References

1. **Xu et al., Nano Energy 2025**  
   Machine learning-guided design of triboelectric nanogenerators

2. **Beycan & Unalan, CAMX 2025**  
   Waste-derived CA-MXene composites for high-performance TENGs

3. **Doganay et al., Nano Energy 2021**  
   Fabric-based wearable TENG: 1.25 W/m² (77 citations)

4. **Yang et al., Nano Energy 2022**  
   Cellulose-based triboelectric nanogenerators

---

## 🚀 Future Development

- [ ] Expand database to 50-100 materials
- [ ] Add more descriptors (target: 200+)
- [ ] Implement feature importance adjuster
- [ ] Add optimization tool
- [ ] Create visualization charts
- [ ] Integrate with experimental data
- [ ] Community contributions

---

## 💻 Technical Details

### Technologies Used
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **ML Library:** Pre-trained models (Random Forest, Gradient Boosting)
- **Excel Processing:** SheetJS (xlsx.js)
- **Styling:** Custom CSS with gradient design
- **Hosting:** GitHub Pages (static site)

### File Structure
```
teng-ml-platform/
├── index.html           # Main website (4 tabs)
├── style.css            # Responsive styling
├── script.js            # ML predictions & pagination
├── teng_database.xlsx   # Material database (Excel)
├── README.md            # This file
└── DEPLOYMENT.md        # Deployment guide
```

### Browser Compatibility
- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

---

## 📦 Deployment

### GitHub Pages (5 Minutes)

**1. Create Repository**
```bash
Repository name: teng-ml-platform
Visibility: Public
```

**2. Upload Files**
- Drag and drop all 5 files (index.html, style.css, script.js, teng_database.xlsx, README.md)

**3. Enable GitHub Pages**
- Settings → Pages
- Source: main branch, / (root)
- Save

**4. Access Website**
```
https://yourusername.github.io/teng-ml-platform/
```

**Done!** 🎉

---

## 📖 Usage Examples

### Example 1: Predict CAMX Performance
1. Click "Load CAMX Data" button
2. Adjust MXene loading to 8%
3. Click "Predict Performance"
4. Result: ~240 V, ~14 μA, ~1.6 W/m²

### Example 2: Compare Polymers
1. Select PTFE polymer
2. Set filler to Ag, loading to 7%
3. Predict: ~400 V, ~18 μA, ~2.0 W/m²
4. Compare with CA-MXene results

### Example 3: Optimize Thickness
1. Load CAMX preset
2. Adjust thickness slider (70-100 μm)
3. Observe power density changes
4. Find optimal thickness

---

## 🤝 Contributing

We welcome contributions from the TENG research community!

### How to Contribute:

1. **Add Materials:** Edit `teng_database.xlsx` and submit PR
2. **Report Issues:** Open GitHub issue with details
3. **Suggest Features:** Discuss in Issues section
4. **Share Results:** Cite this platform in your publications

---

## 📄 Citation

If you use this platform in your research, please cite:

```bibtex
@software{beycan2025teng,
  author = {Beycan, Burhan and Unalan, Husnu Emrah},
  title = {TENG Machine Learning Platform: Predict TENG Performance Without Experiments},
  year = {2025},
  publisher = {GitHub},
  url = {https://github.com/yourusername/teng-ml-platform}
}
```

---

## 📧 Contact

**Questions or Collaborations:**
- Email: [your.email@metu.edu.tr]
- GitHub Issues: [Open an issue](https://github.com/yourusername/teng-ml-platform/issues)
- Institution: Middle East Technical University (METU)

---

## 📜 License

MIT License - See [LICENSE](LICENSE) file for details

---

## 🙏 Acknowledgments

- **METU Materials Engineering** for research support
- **Prof. Emrah Ünalan's Lab** for experimental validation
- **Xu et al.** for ML framework inspiration
- **TENG Research Community** for data contributions

---

## 📊 Statistics

![Materials](https://img.shields.io/badge/Materials-14-blue)
![Descriptors](https://img.shields.io/badge/Descriptors-81-purple)
![Polymers](https://img.shields.io/badge/Polymers-8-green)
![Fillers](https://img.shields.io/badge/Fillers-4-orange)
![R² (Isc)](https://img.shields.io/badge/R²%20(Isc)-0.90-success)

---

**Built with ❤️ by Burhan Beycan & Prof. Emrah Ünalan at METU**

**Excel-based database - No coding required to add materials!** 📊

---

*Last updated: October 7, 2025*
