function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

const projectData = {
  churn: {
    title: "Customer Churn MLOps Pipeline",
    stack: "Python · Scikit-learn · XGBoost · MLflow · DVC · FastAPI · Docker · Evidently · Render",
    body: `
      <p>End-to-end production machine learning pipeline for customer churn prediction with automated experiment tracking, data versioning, CI/CD, and scheduled drift monitoring.</p>
      <h3>Key Highlights</h3>
      <ul>
        <li>Achieved <strong>0.8421 ROC-AUC</strong>, <strong>0.6547 PR-AUC</strong>, and <strong>0.6263 F1</strong> with XGBoost.</li>
        <li>Experiment tracking via MLflow and data/model versioning with DVC + DagsHub.</li>
        <li>Served through FastAPI + Pydantic inside multi-stage Docker images deployed on Render with GitHub Actions CI/CD and Evidently drift checks.</li>
      </ul>
    `,
  },
  car: {
    title: "Car Price Predictor",
    stack: "Python · Pandas · Scikit-learn · Jupyter Notebook",
    body: `
      <p>Supervised regression pipeline built to predict general car prices based on vehicle specifications, brand attributes, and market features.</p>
      <h3>Key Highlights</h3>
      <ul>
        <li>Comprehensive feature engineering, outlier handling, and categorical encoding.</li>
        <li>Evaluated multiple regression models with cross-validation to optimize predictive accuracy.</li>
      </ul>
    `,
  },
};

function openCvModal() {
  document.getElementById("cv-modal").classList.add("active");
}

function openProjectModal(key) {
  const data = projectData[key];
  if (!data) return;
  document.getElementById("project-modal-title").textContent = data.title;
  document.getElementById("project-modal-stack").textContent = data.stack;
  document.getElementById("project-modal-body").innerHTML = data.body;
  document.getElementById("project-modal").classList.add("active");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

function closeModalOnBackdrop(event, id) {
  if (event.target.id === id) {
    closeModal(id);
  }
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal("cv-modal");
    closeModal("project-modal");
  }
});
