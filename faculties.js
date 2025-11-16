// faculties.js - Faculty Detail Data and Rendering (TÄZELENEN)

const facultyData = { 
    // 1. Chemistry & Nanotechnology (chem_nano)
    'chem_nano': {
        name: 'Chemistry & Nanotechnology',
        dean: 'Prof. J. Annayewa',
        departments: [
            { name: 'Nanomaterials Engineering', desc: 'Süper kiçi ululykdaky materiallaryň döredilmegi we ulanylyşy.' },
            { name: 'Applied Chemistry', desc: 'Himiýa proseslerini senagat we durmuş meselelerini çözmek üçin ulanmak.' },
            { name: 'Polymer Science', desc: 'Plastmassalar we uly molekulaly birleşmeleriň gurluşyny we häsiýetlerini öwrenmek.' },
            { name: 'Analytical Methods', desc: 'Maddalaryň himiki düzümini we mukdaryny kesgitlemek usullary.' }
        ]
    },

    // 2. Biotechnology & Ecology (bio_eco)
    'bio_eco': {
        name: 'Biotechnology & Ecology',
        dean: 'Dr. M. Gurbanow',
        departments: [
            { name: 'Molecular Biology', desc: 'Janly organizmleriň molekulýar derejedäki işjeňligini we genetikasyny öwrenmek.' },
            { name: 'Environmental Protection', desc: 'Daşky gurşawy hapalanmadan goramak we tebigy serişdeleri rejeli ulanmak.' },
            { name: 'Agricultural Biotechnology', desc: 'Ösümlik we haýwan genlerini kämilleşdirmek arkaly oba hojalyk önümçiligini ýokarlandyrmak.' },
            { name: 'Bioinformatics', desc: 'Biologiki maglumatlary derňemek üçin kompýuter ylymlaryny ulanmak.' }
        ]
    },
    
    // 3. Computer Science & IT (comp_it)
    'comp_it': { 
        name: 'Computer Science & IT',
        dean: 'Dr. B. Amanov',
        departments: [
            { name: 'Software Development', desc: 'Programma üpjünçiligini döretmek we hyzmat etmek.' },
            { name: 'Data Science & AI', desc: 'Uly göwrümli maglumatlary derňemek we emeli aň ulgamlaryny döretmek.' },
            { name: 'Computer Networks', desc: 'Kompýuter ulgamlaryny gurnamak, dolandyrmak we hakynda teoriýalary öwrenmek.' },
            { name: 'Programming Languages', desc: 'Dürli programmirleme dilleriniň sintaksislerini we logikasyny öwrenmek.' }
        ]
    },
    
    // 4. Cyber-Physical Systems (cyber_phys)
    'cyber_phys': { 
        name: 'Cyber-Physical Systems',
        dean: 'Mekan Allyev',
        departments: [
            { name: 'Automation and control, №121', desc: 'Automation and Control Engineering is about making machines and systems run on their own to do jobs better and faster without people constantly interfering.' },
            { name: 'Electronics and Nanoelectronics, №122', desc: 'Electronics is all about using tiny electric parts to control things like phones and computers, and Nanoelectronics makes those parts incredibly smaller and faster.' },
            { name: 'Mechatronics and robotics, №123', desc: 'Mechatronics builds smart machines by combining mechanics, electronics, and computers; Robotics applies this to specifically make and use robots.' },
            { name: 'Biomedical electronics, №124', desc: 'Biomedical Electronics uses electronic technology to create and fix devices that help human health and medicine.' },
            { name: 'Physics of modern technologies, №125', desc: 'Physics of Modern Technologies is using the basic laws of nature to create all the advanced gadgets and systems we use today.' },
            { name: 'Technical means of data protection, №126', desc: 'Technical Means of Data Protection uses software and technology (like secret codes and digital locks) to keep digital information safe from hackers and loss.' },
            { name: 'Digital economy, №127', desc: 'Digital Economy studies how internet and technology are changing how we buy, sell, and do business.' },
        ]
    },
    
    // 5. Economics of Innovations (econ_innov)
    'econ_innov': { 
        name: 'Economics of Innovations',
        dean: 'Assoc. Prof. E. Atayewa',
        departments: [
            { name: 'Innovation Management', desc: 'Täze tehnologiýalary we önümleri bazara çykarmagy dolandyrmak.' },
            { name: 'Startup Economics', desc: 'Täze işewürlikleriň (startup) maliýe we ykdysady esaslary.' },
            { name: 'Market Analysis', desc: 'Bazaryň ýagdaýyny, tendensiýalaryny we müşderi isleglerini derňemek.' },
            { name: 'Technology Commercialization', desc: 'Ylmy açyşlary girdeji gazanmak üçin önüme öwürmek.' }
        ]
    }
};

function loadFacultyDetail() { 
    const urlParams = new URLSearchParams(window.location.search);
    const facultyId = urlParams.get('id');

    const faculty = facultyData[facultyId]; 
    const detailContent = document.getElementById('departmentsContent');
    const detailTitle = document.getElementById('facultyDetailTitle'); 
    const facultyBody = document.getElementById('facultyBody'); 

    if (!faculty) {
        detailTitle.textContent = 'Fakultet not found';
        detailContent.innerHTML = `<p style="color:red; text-align:center;">Talap edilen fakultet ID-si (${facultyId}) tapylmady.</p>`;
        return;
    }
    
    // FONY WE ADY DÜZETMEK
    facultyBody.classList.add(`faculty-${facultyId}-bg`);
    detailTitle.textContent = faculty.name; 

    // ✅ TÄZELENEN: Bölümleri (Ugurlary) ýüklemek we düşündirişi goşmak ✅
    let departmentListHTML = faculty.departments.map(dept => 
        `<li class="department-item">
            <div class="dept-name">
                <i class="fas fa-arrow-right" style="color:#f59e0b; margin-right:10px;"></i>
                <strong>${dept.name}</strong>
            </div>
            <p class="dept-desc">${dept.desc}</p>
        </li>`
    ).join('');

    detailContent.innerHTML = `
        <div class="department-list">
            <h3>Dean of faculty: ${faculty.dean}</h3>
            <ul>${departmentListHTML}</ul>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    if (window.location.pathname.includes('faculty-detail.html')) {
        loadFacultyDetail();
    }
});