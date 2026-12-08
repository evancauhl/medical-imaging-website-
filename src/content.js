const topic = (title, description, connection) => ({ title, description, connection });

export const domains = [
  {
    id: 'basics', number: '01', title: 'The foundations', short: 'Start with the essentials.', category: 'Resources', symbol: '◎',
    description: 'Build a shared language for medical imaging: how signals are created, how images are formed, and how image quality is measured.',
    intro: 'A medical image is a measurement made visible. Begin with the relationship between energy, tissue, detectors, and computation before exploring individual imaging modalities.',
    topics: [
      topic('The Essential Physics of Medical Imaging', 'A core reference by Bushberg and colleagues covering imaging physics, instrumentation, image quality, and radiation protection. Your agenda lists the fourth edition.', 'Use it to connect X-ray production and interactions to radiography, CT, nuclear medicine, ultrasound, and MRI.'),
      topic('Introduction to Medical Imaging', 'The text by Smith and Webb connects physics, engineering, and clinical applications. It offers a useful bridge between the underlying science and the design of an imaging system.', 'Compare how different modalities acquire information and why particular techniques suit different clinical questions.'),
      topic('Medical Imaging Signals and Systems', 'The text by Prince and Links develops a signals-and-systems approach to image formation, sampling, reconstruction, and image quality. Your agenda lists the second edition.', 'Study convolution, Fourier methods, and system response to understand how measured data becomes an image.'),
    ],
    takeaway: 'Learn to describe an imaging system from the source of its signal to the quality of its final image.',
    related: ['physics', 'computing', 'medicine'],
  },
  {
    id: 'physics', number: '02', title: 'Physics & mathematics', short: 'Understand the invisible.', category: 'Science', symbol: '∿',
    description: 'Explore the physical laws and mathematical tools that make it possible to measure the inside of the human body.',
    intro: 'Each imaging modality depends on a different physical interaction. Physics explains where the signal comes from; mathematics gives us the language to model it, recover it, and understand its limits.',
    topics: [
      topic('Mechanics', 'Study forces, motion, energy, and equilibrium, from rigid bodies to deformable systems.', 'Mechanics supports patient positioning, scanner motion, and the analysis of tissue movement.'),
      topic('Electromagnetism', 'Explore electric and magnetic fields, electromagnetic waves, induction, and the behavior of charged particles.', 'These principles underpin MRI magnets and coils, X-ray tubes, and the electronics that detect imaging signals.'),
      topic('Quantum physics', 'Learn about quantized energy, photons, atomic structure, and spin.', 'Atomic transitions explain characteristic X-rays, while nuclear spin is central to magnetic resonance imaging.'),
      topic('Radiation physics', 'Study radiation sources, attenuation, scattering, energy deposition, and the distinction between dose and activity.', 'Understanding interactions helps explain image contrast and the balance between image quality and radiation exposure.'),
      topic('Acoustics & wave physics', 'Investigate wave propagation, reflection, refraction, interference, and the Doppler effect.', 'Ultrasound uses echoes and frequency shifts to image anatomy and estimate motion such as blood flow.'),
      topic('Thermal physics & thermodynamics', 'Explore temperature, heat transfer, energy conservation, and thermodynamic processes.', 'Thermal limits affect X-ray tube operation, scanner cooling, and energy deposition during imaging.'),
      topic('Mathematics', 'Build fluency in calculus, linear algebra, differential equations, probability, and Fourier analysis.', 'These tools describe signals, quantify uncertainty, and support tomographic reconstruction and image analysis.'),
    ],
    takeaway: 'Explain the origin of an imaging signal and the physical limits of the measurement.',
    related: ['electronics', 'computing', 'chemistry'],
  },
  {
    id: 'chemistry', number: '03', title: 'Chemistry', short: 'Follow the molecules.', category: 'Science', symbol: '⌬',
    description: 'Understand the substances, tracers, and molecular interactions that help make biological structures visible.',
    intro: 'Chemistry connects imaging technology to the molecular world. It explains how contrast agents interact with their surroundings, how radiotracers are produced, and how composition influences a measured signal.',
    topics: [
      topic('General chemistry', 'Review atomic structure, bonding, chemical reactions, solutions, concentration, and acid–base behavior.', 'These foundations help explain tissue composition and the properties of imaging agents.'),
      topic('Physical chemistry', 'Study thermodynamics, reaction kinetics, equilibrium, and the molecular basis of spectroscopy.', 'Molecular motion and interactions influence magnetic resonance behavior and tracer stability.'),
      topic('Analytical chemistry', 'Learn how substances are identified and quantified, including calibration, sensitivity, and measurement uncertainty.', 'Analytical methods support the quality control and characterization of imaging agents.'),
      topic('Radiochemistry & nuclear chemistry', 'Explore isotopes, radioactive decay, labeling methods, and the preparation of radiopharmaceuticals.', 'PET and SPECT use radionuclides to reveal the distribution of labeled compounds in the body.'),
      topic('Contrast media chemistry', 'Compare the properties of iodinated agents, gadolinium-based agents, and ultrasound microbubbles.', 'Different agents modify X-ray attenuation, magnetic relaxation, or acoustic scattering. Clinical selection also depends on patient-specific risks.'),
    ],
    takeaway: 'Connect the properties of an imaging agent to the contrast or physiological information it produces.',
    related: ['biology', 'physics', 'medicine'],
  },
  {
    id: 'biology', number: '04', title: 'Biology', short: 'Know what you are seeing.', category: 'Science', symbol: '✳',
    description: 'Connect cells, tissues, organs, and disease processes to the structures and functions seen in medical images.',
    intro: 'An image becomes meaningful when it is understood in a biological context. Anatomy describes the structures; physiology explains their function; pathology explores how disease changes both.',
    topics: [
      topic('General biology', 'Study cells, membranes, genetics, metabolism, and biological organization.', 'Cellular processes determine how tissues respond to their environment and how some imaging tracers are taken up.'),
      topic('Human anatomy', 'Learn the location, shape, and spatial relationships of organs and body systems.', 'Cross-sectional anatomy is essential for navigating CT and MRI and recognizing normal structures.'),
      topic('Human physiology', 'Explore how body systems work, including circulation, respiration, filtration, and neural signaling.', 'Perfusion, diffusion, flow, and functional imaging measure aspects of these physiological processes.'),
      topic('Histology & tissue biology', 'Examine how cells and extracellular components form different tissues.', 'Tissue composition and microstructure contribute to image contrast, ultrasound scattering, and diffusion behavior.'),
      topic('Pathology & cancer biology', 'Study mechanisms of disease, inflammation, tissue injury, and tumor development.', 'Imaging can help characterize disease, assess its extent, and monitor change, alongside clinical and laboratory evidence.'),
      topic('Biophysics', 'Apply physical models to biological systems, including transport, membrane behavior, and tissue mechanics.', 'Biophysics connects measurable properties such as diffusion and stiffness to biological structure and function.'),
    ],
    takeaway: 'Relate the appearance of an image to the underlying anatomy, function, and tissue properties.',
    related: ['medicine', 'chemistry', 'physics'],
  },
  {
    id: 'medicine', number: '05', title: 'Medicine', short: 'Start with the clinical question.', category: 'Clinical', symbol: '+',
    description: 'Discover how imaging supports clinical decisions, from choosing an examination to communicating its findings.',
    intro: 'Medical imaging is part of a larger care pathway. The useful question is not only what a scanner can show, but which examination can provide information that matters for a particular patient.',
    topics: [
      topic('Radiology & diagnostic imaging', 'Learn the roles of radiography, CT, MRI, ultrasound, and nuclear medicine in evaluating disease.', 'Modality choice depends on the clinical question, diagnostic performance, availability, and patient considerations.'),
      topic('Modality-specific medicine', 'Explore the indications, strengths, limitations, and patient preparation associated with each imaging technique.', 'CT offers fast cross-sectional imaging; MRI offers varied soft-tissue contrast; ultrasound supports real-time examinations; PET and SPECT map tracer distribution.'),
      topic('Clinical guidelines & reporting systems', 'Understand appropriateness guidance and structured reporting frameworks such as BI-RADS and PI-RADS.', 'Standardized terminology supports consistent communication. Always consult current official guidance and qualified clinical supervision.'),
      topic('Clinical workflow', 'Follow the path from referral and screening through acquisition, interpretation, reporting, and follow-up.', 'Reliable identity checks, safety screening, protocol selection, and communication are essential parts of an imaging service.'),
      topic('Clinical imaging research', 'Study research questions, study design, reference standards, bias, and diagnostic performance measures.', 'Sensitivity, specificity, and validation help assess whether a new imaging technique is useful in practice.'),
    ],
    takeaway: 'Understand how an imaging examination fits into a clinical decision and a patient’s care pathway.',
    related: ['biology', 'additional-engineering', 'organizations'],
  },
  {
    id: 'electronics', number: '06', title: 'Electronics & electrotechnology', short: 'From interaction to signal.', category: 'Engineering', symbol: '⌁',
    description: 'Explore the circuits, sensors, power systems, and instrumentation that turn physical interactions into usable measurements.',
    intro: 'Between a physical event and a digital image sits a chain of electronic systems. Each stage must preserve useful information while managing noise, dynamic range, timing, power, and safety.',
    topics: [
      topic('Electrical engineering', 'Build a foundation in circuit laws, impedance, power, and frequency-dependent behavior.', 'Circuit models help describe scanner subsystems, signal paths, and the interaction between components.'),
      topic('Analog electronics', 'Study amplifiers, filters, feedback, and sources of electrical noise.', 'Weak detector signals need careful amplification and filtering before digitization.'),
      topic('Digital electronics & digital systems', 'Learn logic, timing, analog-to-digital conversion, and the roles of processors and FPGAs.', 'Digital acquisition systems coordinate measurements and move large streams of data reliably.'),
      topic('Signal processing electronics', 'Explore sampling, anti-aliasing, filtering, demodulation, and real-time signal processing.', 'These operations recover information from detector and coil outputs while controlling unwanted components.'),
      topic('Medical instrumentation', 'Study measurement chains, calibration, isolation, and the design of instruments used around patients.', 'Imaging equipment must produce repeatable measurements while meeting demanding safety requirements.'),
      topic('Sensors & detector engineering', 'Compare semiconductor detectors, scintillators, photodetectors, ultrasound transducers, and RF coils.', 'Detector efficiency, spatial resolution, bandwidth, and noise influence the quality of acquired data.'),
      topic('Electrical power & high-voltage engineering', 'Explore power conversion, insulation, high-voltage generation, and electrical protection.', 'X-ray generation and other scanner subsystems require controlled power and specialized safety engineering.'),
      topic('Electromagnetic compatibility & shielding', 'Learn how interference is emitted, coupled, measured, and reduced.', 'Shielding and grounding help prevent interference from obscuring weak signals or disrupting nearby equipment.'),
    ],
    takeaway: 'Trace an acquisition chain from detector response through amplification, digitization, and data transfer.',
    related: ['physics', 'computing', 'mechanical-engineering'],
  },
  {
    id: 'computing', number: '07', title: 'Programming & computation', short: 'Turn data into understanding.', category: 'Engineering', symbol: '⌘',
    description: 'Build the computational skills to process, reconstruct, analyze, and manage medical imaging data.',
    intro: 'Modern imaging is computational. Software transforms measurements into images, extracts useful features, and connects scanners with the people and systems that depend on them.',
    topics: [
      topic('Programming fundamentals', 'Learn variables, control flow, functions, data structures, testing, and version control. Python is a practical starting point for scientific work.', 'Small reproducible programs can load images, inspect metadata, and automate common analysis steps.'),
      topic('Mathematical & computational methods', 'Study numerical linear algebra, optimization, interpolation, probability, and numerical stability.', 'Imaging algorithms often solve large inverse problems with imperfect and noisy measurements.'),
      topic('Digital image processing', 'Explore intensity transformations, filtering, sampling, morphology, and image registration.', 'Processing can reveal useful features, but changes must be evaluated for lost information or introduced artifacts.'),
      topic('Medical image reconstruction', 'Learn how measurements are converted into images through analytical and iterative methods.', 'Examples include filtered back projection in CT and Fourier-based reconstruction in MRI.'),
      topic('Computer vision', 'Study segmentation, detection, registration, and quantitative feature extraction.', 'These methods help locate structures, compare examinations, and measure changes in anatomy.'),
      topic('Machine learning & deep learning', 'Explore model training, validation, generalization, uncertainty, and dataset bias.', 'Imaging models require careful separation of patients across datasets and evaluation beyond a single accuracy score.'),
      topic('Medical imaging formats & infrastructure', 'Learn the roles of DICOM, NIfTI, PACS, and related clinical information systems.', 'Metadata, orientation, interoperability, and secure data handling are as important as the pixel values.'),
      topic('Medical imaging datasets', 'Study data provenance, annotation, licensing, de-identification, and representative sampling.', 'Public research collections such as TCIA can support learning; always check usage terms and privacy requirements before using data.'),
    ],
    takeaway: 'Build reproducible workflows that preserve image geometry, data provenance, and meaningful validation.',
    related: ['physics', 'electronics', 'additional-engineering'],
  },
  {
    id: 'mechanical-engineering', number: '08', title: 'Mechanics, materials & manufacturing', short: 'Engineer the physical system.', category: 'Engineering', symbol: '⊞',
    description: 'Discover how scanners are designed, built, cooled, supported, and integrated into clinical spaces.',
    intro: 'An imaging system is also a physical machine. Its performance depends on precision structures, suitable materials, thermal control, manufacturing quality, and a carefully planned installation.',
    topics: [
      topic('Engineering mechanics', 'Apply statics, dynamics, and strength-of-materials principles to engineered structures.', 'Scanner frames, rotating gantries, and patient supports must withstand loads while maintaining alignment.'),
      topic('Mechanical design', 'Learn tolerancing, joints, motion systems, reliability, and design for assembly and service.', 'Precise positioning and maintainable components support repeatable imaging performance.'),
      topic('Materials science & engineering', 'Explore mechanical, thermal, electrical, magnetic, and radiation-related material properties.', 'Material choices influence detector behavior, shielding, MRI compatibility, and structural performance.'),
      topic('Thermal engineering & cooling systems', 'Study heat generation, conduction, convection, heat exchangers, and cooling circuits.', 'Thermal management protects scanner components and helps maintain stable operation.'),
      topic('Fluid mechanics', 'Understand fluid flow, pressure losses, pumps, and transport through channels and pipes.', 'Fluid models support cooling-system design and the study of biological flow in imaging research.'),
      topic('Vibrations & acoustics engineering', 'Analyze vibration, resonance, damping, and sound propagation in structures and spaces.', 'Mechanical stability affects image quality, while acoustic control contributes to patient and staff comfort.'),
      topic('Manufacturing engineering', 'Explore machining, forming, additive manufacturing, assembly, and process control.', 'Repeatable production and inspection help turn a scanner design into dependable equipment.'),
      topic('CAD, CAE & engineering simulation', 'Learn geometric modeling, finite element analysis, and computational simulation.', 'Virtual prototypes can evaluate structural, thermal, and electromagnetic behavior before hardware is built.'),
      topic('Medical imaging equipment engineering', 'Connect subsystem design with installation, calibration, maintenance, and lifecycle planning.', 'Equipment performance depends on interactions between mechanics, electronics, software, and the operating environment.'),
      topic('Construction & imaging facility engineering', 'Consider room layout, structural loads, utilities, shielding, access, and modality-specific requirements.', 'Imaging facilities need coordinated planning by qualified professionals, including MRI safety and radiation shielding where applicable.'),
    ],
    takeaway: 'See the scanner and its room as one engineered system with interacting physical constraints.',
    related: ['electronics', 'additional-engineering', 'physics'],
  },
  {
    id: 'additional-engineering', number: '09', title: 'Systems, safety & quality', short: 'Make the whole system work.', category: 'Engineering', symbol: '◇',
    description: 'Connect technical performance with reliability, protection, quality, regulation, and secure infrastructure.',
    intro: 'A successful imaging technology needs more than a working prototype. Systems thinking brings requirements, risk management, verification, and lifecycle responsibilities into a coherent whole.',
    topics: [
      topic('Systems engineering', 'Learn requirements management, interfaces, trade studies, verification, and validation.', 'Imaging systems combine tightly coupled subsystems that must work together under real clinical conditions.'),
      topic('Quality engineering & metrology', 'Study calibration, traceability, uncertainty, acceptance testing, and ongoing quality assurance.', 'Consistent image quality depends on measurements that are repeatable, meaningful, and monitored over time.'),
      topic('Radiation protection & safety engineering', 'Explore justification, optimization, exposure control, shielding, and broader equipment hazards.', 'Ionizing-radiation protection differs from MRI and ultrasound safety. Each modality requires its own risk controls.'),
      topic('Medical device regulatory engineering', 'Understand how intended use, risk management, technical documentation, and clinical evidence support regulatory processes.', 'Requirements vary by jurisdiction and device. Familiarity with relevant standards supports responsible development.'),
      topic('Cybersecurity & imaging infrastructure', 'Learn access control, network segmentation, secure updates, monitoring, and incident response.', 'Scanners and image archives are connected clinical systems that must protect patient information and service availability.'),
    ],
    takeaway: 'Evaluate an imaging technology across its entire lifecycle, including the people and systems around it.',
    related: ['mechanical-engineering', 'computing', 'medicine'],
  },
  {
    id: 'organizations', number: '10', title: 'Organizations & communities', short: 'Learn from the wider field.', category: 'Resources', symbol: '↗',
    description: 'Find the professional societies and public organizations in your agenda, with links to their official websites.',
    intro: 'Medical imaging is a collaborative field. These organizations offer different perspectives on research, education, clinical practice, engineering, and safety. Some resources are open; others require membership or payment.',
    topics: [
      { ...topic('AAPM', 'The American Association of Physicists in Medicine is a professional organization for medical physics.', 'Explore educational material, scientific meetings, and reports on imaging, therapy, and quality assurance.'), url: 'https://www.aapm.org/', linkLabel: 'Visit AAPM' },
      { ...topic('IAEA', 'The International Atomic Energy Agency supports the safe and peaceful use of nuclear technologies.', 'Its human health and radiation protection resources cover diagnostic radiology, nuclear medicine, and medical physics.'), url: 'https://www.iaea.org/', linkLabel: 'Visit IAEA' },
      { ...topic('NIBIB', 'The US National Institute of Biomedical Imaging and Bioengineering supports research at the intersection of engineering, biology, and medicine.', 'Its educational resources introduce imaging modalities and emerging biomedical technologies.'), url: 'https://www.nibib.nih.gov/', linkLabel: 'Visit NIBIB' },
      { ...topic('RSNA', 'The Radiological Society of North America is a professional society focused on radiology education, research, and practice.', 'Explore journals, education, scientific meetings, and resources for imaging professionals.'), url: 'https://www.rsna.org/', linkLabel: 'Visit RSNA' },
      { ...topic('ESR', 'The European Society of Radiology supports radiology education, research, and professional collaboration.', 'Its activities include the European Congress of Radiology and educational resources for the radiology community.'), url: 'https://www.myesr.org/', linkLabel: 'Visit ESR' },
      { ...topic('SPIE', 'SPIE is the international society for optics and photonics.', 'Its medical imaging community covers imaging physics, image processing, computer-aided diagnosis, and related technologies.'), url: 'https://spie.org/', linkLabel: 'Visit SPIE' },
      { ...topic('IEEE', 'IEEE is a technical professional organization spanning electrical engineering, electronics, computing, and related fields.', 'Its societies and publications connect medical imaging with signal processing, instrumentation, and biomedical engineering.'), url: 'https://www.ieee.org/', linkLabel: 'Visit IEEE' },
    ],
    takeaway: 'Use authoritative organizations to deepen your learning and follow developments beyond this introductory atlas.',
    related: ['basics', 'medicine', 'additional-engineering'],
  },
];

export const topicCount = domains.reduce((sum, domain) => sum + domain.topics.length, 0);
export const categories = ['All fields', 'Science', 'Clinical', 'Engineering', 'Resources'];
export const findDomain = (id) => domains.find((domain) => domain.id === id);
export function filterDomains(query = '', category = 'All fields') {
  const search = query.trim().toLowerCase();
  return domains.filter((domain) => (category === 'All fields' || domain.category === category) &&
    [domain.title, domain.description, ...domain.topics.map((item) => `${item.title} ${item.description} ${item.connection}`)].join(' ').toLowerCase().includes(search));
}
