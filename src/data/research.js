// Publications, grouped by status.
// IMPORTANT: keep each `status` string exactly as it is. "Submitted", "With editor",
// "Under review" and "Accepted" are different stages; do not merge or upgrade them.
//
// Fields:
//   venue    – where it was published / accepted / submitted
//   role     – author position + contribution
//   authors  – full author list (only where known)
//   result / takeaway – optional key finding
//   link     – optional URL to the paper

export const publicationGroups = [
  {
    heading: "Published",
    papers: [
      {
        title: "Attention Enhanced Ensembled Model for Alzheimer’s Disease Detection",
        status: "Published",
        venue: "ICNGN 2025 (IEEE) · Dec 2025 · Presented in Singapore",
        role: "Co-author: data cleaning, model evaluation, co-writing.",
        link: "https://ieeexplore.ieee.org/document/11413794"
        // TODO(Jeff): full author list, if you want it shown.
      }
    ]
  },
  {
    heading: "Accepted",
    papers: [
      {
        title: "Hidden at the Darkest Skin Type: Fitzpatrick Groupings Dilute a Malignancy-Detection Gap at FST VI",
        status: "Accepted",
        venue: "ICCIDS 2027",
        authors: "Jeff Herbert, Rakthesh T G, K Uma Maheswari",
        role: "First author: study design, experiments, writing.",
        result: "With training on all six skin types, sensitivity at FST VI was 0.48 vs 0.73–0.77 for FST I–IV, while a light/dark split showed only a 0.04 difference.",
        takeaway: "Audits should report sensitivity per Fitzpatrick type, not aggregated bins."
        // TODO(Jeff): add a link (preprint or proceedings) once available.
      }
    ]
  },
  {
    heading: "Under Review / Submitted",
    papers: [
      {
        title: "Heterogeneous Visual and Cross-Modal Evidence Fusion for Synthetic Document Forgery Detection Under Identity-Grouped Evaluation: The CrossVerify System",
        status: "Submitted",
        venue: "Array (Elsevier)",
        role: "First author: built the dataset (generated about half the forged images), integrated all models, co-writing."
      },
      {
        title: "Hybrid EffSwin: A Gated CNN-Transformer Model for Lumpy Skin Disease Detection with Duplicate-Aware Cross-Dataset Evaluation",
        status: "With editor",
        // TODO(Jeff): which Frontiers journal?
        venue: "Frontiers",
        role: "First author: designed the gated CNN-Transformer model and duplicate-aware evaluation."
      },
      {
        title: "From Accuracy to Deployment: Benchmarking YOLOv8–YOLOv11 Architectural Variants for Small and Occluded Object Detection in UAV Imagery",
        status: "Under review",
        venue: "Scientific Reports (Springer Nature)",
        role: "First author: designed the benchmark, analysed accuracy vs inference cost."
      },
      {
        title: "Deep Learning for Leukemia Detection: A Comparative Study of CNN and Transformer Architectures on Peripheral Blood Smear Images",
        status: "Under review",
        // TODO(Jeff): which Frontiers journal?
        venue: "Frontiers",
        // Author position taken from jeff_cv.pdf (Nov 2026), which lists "First author".
        role: "First author: implemented and compared CNN and Transformer models."
      },
      {
        title: "LinkVisionNet+ with Hybrid Election-Based and Social Spider Hyperparameter Optimisation for Polyp Segmentation",
        status: "Submitted",
        venue: "Array (Elsevier)",
        role: "Second author: model development and optimisation experiments."
      },
      {
        title: "A Hierarchical Attention Enhanced Swin Transformer U-Net for Automated Dental Caries Segmentation",
        status: "Submitted",
        // TODO(Jeff): which Springer Nature journal?
        venue: "Springer Nature",
        role: "First author: designed and implemented the Swin U-Net segmentation model."
      }
    ]
  },
  {
    heading: "Completed",
    papers: [
      {
        title: "Deep Learning Based Cherry Segmentation in Natural Orchard Environments: A Comparative Analysis of U-Net Variants",
        // Paper is finished but has not been submitted anywhere yet, so no venue is shown.
        status: "Completed, not yet submitted",
        role: "First author: built the U-Net models and ran the experiments."
      }
    ]
  }
];

// TODO(Jeff): confirm this project is still active. It was on the previous site and is
// not in the latest profile, so it has been kept unchanged rather than removed.
export const ongoingResearch = [
  {
    title: "Gastrointestinal Disease Detection using Deep Learning",
    status: "In Progress",
    description: "Developing a lightweight deep learning based system for automated gastrointestinal disease detection from endoscopic images using the Kvasir dataset.",
    tags: [
      "Deep Learning",
      "Medical AI",
      "Computer Vision",
      "Image Classification"
    ]
  }
];
