document.addEventListener('DOMContentLoaded', () => {
    const zileSaptamana = ["Luni", "Marți", "Miercuri", "Joi", "Vineri"];

    const detaliiFacultati = {
        "Facultatea de Inginerie Electrică și Știința Calculatoarelor": {
            descriere: "Programe de studii în Calculatoare, Automatică și Informatică Aplicată, Electronică Aplicată și Energetică.",
            site: "https://fiesc.usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: [
                { zi: "Luni", interval: "08:00 - 10:00", activitate: "Programare și Algoritmi (Curs)", sala: "C101" },
                { zi: "Luni", interval: "10:00 - 12:00", activitate: "Structuri de Date (Laborator)", sala: "C202" },
                { zi: "Marți", interval: "10:00 - 12:00", activitate: "Arhitectura Calculatoarelor (Laborator)", sala: "C204" },
                { zi: "Marți", interval: "12:00 - 14:00", activitate: "Sisteme de Operare (Curs)", sala: "C103" },
                { zi: "Miercuri", interval: "12:00 - 14:00", activitate: "Circuite Electrice (Seminar)", sala: "E102" },
                { zi: "Joi", interval: "08:00 - 10:00", activitate: "Baze de Date (Laborator)", sala: "C206" },
                { zi: "Joi", interval: "10:00 - 12:00", activitate: "Rețele de Calculatoare (Curs)", sala: "C101" },
                { zi: "Vineri", interval: "09:00 - 11:00", activitate: "Inginerie Software (Seminar)", sala: "C201" }
            ]
        },
        "Facultatea de Economie, Administrație și Afaceri": {
            descriere: "Formare în Management, Contabilitate, Finanțe și Bănci, Economie și Afaceri Internaționale, Turism.",
            site: "https://feaa.usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: [
                { zi: "Luni", interval: "10:00 - 12:00", activitate: "Microeconomie (Curs)", sala: "A105" },
                { zi: "Marți", interval: "08:00 - 10:00", activitate: "Statistica Economică (Seminar)", sala: "A204" },
                { zi: "Miercuri", interval: "08:00 - 10:00", activitate: "Contabilitate Financiară (Seminar)", sala: "A202" },
                { zi: "Miercuri", interval: "10:00 - 12:00", activitate: "Finanțe Publice (Curs)", sala: "A101" },
                { zi: "Joi", interval: "12:00 - 14:00", activitate: "Marketing Strategic (Seminar)", sala: "A208" },
                { zi: "Joi", interval: "14:00 - 16:00", activitate: "Management General (Curs)", sala: "A301" },
                { zi: "Vineri", interval: "10:00 - 12:00", activitate: "Economie Europeană (Seminar)", sala: "A106" }
            ]
        },
        "Facultatea de Litere și Științe ale Comunicării": {
            descriere: "Specializări în Limbi și Literaturi (Română, Engleză, Franceză, Germană, Spaniolă), Comunicare și Relații Publice.",
            site: "https://litere.usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: [
                { zi: "Luni", interval: "10:00 - 12:00", activitate: "Limba Română Contemporană (Curs)", sala: "F101" },
                { zi: "Marți", interval: "08:00 - 10:00", activitate: "Teoria Comunicării (Curs)", sala: "F103" },
                { zi: "Miercuri", interval: "10:00 - 12:00", activitate: "Literatură Comparată (Seminar)", sala: "F201" },
                { zi: "Joi", interval: "09:00 - 11:00", activitate: "Limba Engleză Aplicată (Seminar)", sala: "F205" },
                { zi: "Joi", interval: "11:00 - 13:00", activitate: "Journalism și Media Digitală (Curs)", sala: "F104" },
                { zi: "Vineri", interval: "09:00 - 11:00", activitate: "Relații Publice și Media (Laborator)", sala: "F110" }
            ]
        },
        "Facultatea de Istorie și Geografie": {
            descriere: "Programe în Istorie, Geografie, Geografia Turismului, Relații Internaționale și Studii Europene.",
            site: "https://fig.usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: [
                { zi: "Luni", interval: "12:00 - 14:00", activitate: "Istorie Contemporană (Curs)", sala: "G102" },
                { zi: "Marți", interval: "12:00 - 14:00", activitate: "Geografia României (Seminar)", sala: "G205" },
                { zi: "Miercuri", interval: "10:00 - 12:00", activitate: "Cartografie și GIS (Laborator)", sala: "G201" },
                { zi: "Joi", interval: "10:00 - 12:00", activitate: "Relații Internaționale (Curs)", sala: "G108" },
                { zi: "Vineri", interval: "08:00 - 10:00", activitate: "Geografia Turismului (Seminar)", sala: "G104" }
            ]
        },
        "Facultatea de Medicină și Științe Biologice": {
            descriere: "Programe de Medicină, Asistență Medicală Generală, Nutriție și Dietetică, Balneofiziokinetoterapie și Biologie.",
            site: "https://fmsb.usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: [
                { zi: "Luni", interval: "08:00 - 10:00", activitate: "Anatomie Funcțională (Curs)", sala: "M101" },
                { zi: "Marți", interval: "10:00 - 12:00", activitate: "Biochimie Medicală (Laborator)", sala: "M201" },
                { zi: "Miercuri", interval: "12:00 - 14:00", activitate: "Fiziologie Umană (Lucrări practice)", sala: "M203" },
                { zi: "Joi", interval: "08:00 - 10:00", activitate: "Nutriție și Dietetică (Curs)", sala: "M104" },
                { zi: "Vineri", interval: "10:00 - 12:00", activitate: "Biologie Celulară (Seminar)", sala: "M106" }
            ]
        },
        "Facultatea de Silvicultură": {
            descriere: "Unul dintre cele mai prestigioase centre de învățământ silvic și ecologic din România.",
            site: "https://silvic.usv.ro/",
            orarUrl: "https://silvic.usv.ro/orar.php",
            orar: [
                { zi: "Luni", interval: "08:00 - 10:00", activitate: "Botanică Forestieră (Curs)", sala: "S101" },
                { zi: "Marți", interval: "10:00 - 12:00", activitate: "Amenajarea Pădurilor (Curs)", sala: "S104" },
                { zi: "Miercuri", interval: "12:00 - 14:00", activitate: "Exploatări Forestiere (Seminar)", sala: "S203" },
                { zi: "Joi", interval: "08:00 - 10:00", activitate: "Ecologie Forestieră (Seminar)", sala: "S201" },
                { zi: "Vineri", interval: "12:00 - 14:00", activitate: "Dendrologie (Laborator)", sala: "S112" }
            ]
        },
        "Facultatea de Drept și Științe Administrative": {
            descriere: "Pregătire juridică și administrativă prin programele de Drept, Administrație Publică și Poliție Locală.",
            site: "https://fdsa.usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: [
                { zi: "Luni", interval: "14:00 - 16:00", activitate: "Drept Civil (Curs)", sala: "D101" },
                { zi: "Marți", interval: "10:00 - 12:00", activitate: "Drept Penal (Seminar)", sala: "D202" },
                { zi: "Miercuri", interval: "14:00 - 16:00", activitate: "Drept Administrativ (Seminar)", sala: "D204" },
                { zi: "Joi", interval: "12:00 - 14:00", activitate: "Drept Constituțional (Curs)", sala: "D105" },
                { zi: "Vineri", interval: "10:00 - 12:00", activitate: "Administrație Publică Locală (Seminar)", sala: "D103" }
            ]
        },
        "Facultatea de Științe ale Educației": {
            descriere: "Formarea viitorilor profesori prin Pedagogia Învățământului Primar și Preșcolar și Psihologie.",
            site: "https://fse.usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: [
                { zi: "Luni", interval: "12:00 - 14:00", activitate: "Psihologia Dezvoltării (Curs)", sala: "E101" },
                { zi: "Marți", interval: "14:00 - 16:00", activitate: "Psihologia Educației (Curs)", sala: "E201" },
                { zi: "Miercuri", interval: "10:00 - 12:00", activitate: "Pedagogie Generală (Seminar)", sala: "E205" },
                { zi: "Joi", interval: "10:00 - 12:00", activitate: "Managementul Clasei de Elevi (Seminar)", sala: "E203" },
                { zi: "Vineri", interval: "08:00 - 10:00", activitate: "Didactica Specialității (Curs)", sala: "E104" }
            ]
        },
        "Facultatea de Inginerie Mecanică, Autovehicule și Robotică": {
            descriere: "Programe moderne în Autovehicule Rutiere, Robotică, Mecatronică și Tehnologia Construcțiilor de Mașini.",
            site: "https://fimar.usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: [
                { zi: "Luni", interval: "10:00 - 12:00", activitate: "Mecanică Aplicată (Curs)", sala: "R102" },
                { zi: "Marți", interval: "12:00 - 14:00", activitate: "Robotică și Acționări (Laborator)", sala: "R208" },
                { zi: "Miercuri", interval: "08:00 - 10:00", activitate: "Grafică Asistată de Calculator - CAD (Laborator)", sala: "R202" },
                { zi: "Joi", interval: "14:00 - 16:00", activitate: "Dinamica Autovehiculelor (Seminar)", sala: "R110" },
                { zi: "Vineri", interval: "10:00 - 12:00", activitate: "Mecatronică Industrială (Curs)", sala: "R105" }
            ]
        },
        "Facultatea de Inginerie Alimentară": {
            descriere: "Specializări în Controlul și Expertiza Produselor Alimentare, Ingineria Produselor Alimentare.",
            site: "https://fia.usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: [
                { zi: "Luni", interval: "10:00 - 12:00", activitate: "Chimie Alimentară (Curs)", sala: "IA102" },
                { zi: "Marți", interval: "08:00 - 10:00", activitate: "Microbiologie Alimentară (Curs)", sala: "IA101" },
                { zi: "Miercuri", interval: "14:00 - 16:00", activitate: "Tehnologia Produselor Alimentare (Laborator)", sala: "IA202" },
                { zi: "Joi", interval: "12:00 - 14:00", activitate: "Siguranța Alimentului (Seminar)", sala: "IA204" },
                { zi: "Vineri", interval: "10:00 - 12:00", activitate: "Controlul Calității (Seminar)", sala: "IA105" }
            ]
        },
        "Facultatea de Educație Fizică și Sport": {
            descriere: "Programe de Educație Fizică și Sportivă, Kinetoterapie și Motricitate Specială.",
            site: "https://fefs.usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: [
                { zi: "Luni", interval: "09:00 - 11:00", activitate: "Teoria și Metoda Antrenamentului (Curs)", sala: "FS101" },
                { zi: "Marți", interval: "11:00 - 13:00", activitate: "Sporturi de Echipă (Lucrări practice)", sala: "Sala Sport" },
                { zi: "Miercuri", interval: "09:00 - 11:00", activitate: "Kinetoterapie (Lucrări practice)", sala: "Sala Sport" },
                { zi: "Joi", interval: "11:00 - 13:00", activitate: "Biomecanică (Seminar)", sala: "FS104" },
                { zi: "Vineri", interval: "09:00 - 11:00", activitate: "Fiziologia Efortului Fizic (Curs)", sala: "FS102" }
            ]
        }
    };

    // 1. Efect de mărire la apropierea cursorului pe imagini
    const imagini = document.querySelectorAll('main img');
    imagini.forEach(img => {
        img.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
        img.style.cursor = 'pointer';
        img.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.08)';
            img.style.boxShadow = '0 10px 24px rgba(0, 51, 102, 0.25)';
        });
        img.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
            img.style.boxShadow = 'none';
        });
    });

    // 2. Crearea secțiunii #orar în <main> (înainte de #contact), dacă nu există deja
    const mainEl = document.querySelector('main');
    let orarSection = document.getElementById('orar');
    if (mainEl && !orarSection) {
        orarSection = document.createElement('section');
        orarSection.id = 'orar';
        orarSection.innerHTML = `
            <h2>Orar Facultăți (Luni – Vineri)</h2>
            <p>Selectează o facultate și o zi din săptămână pentru a vizualiza orarul complet:</p>
            <div style="display: flex; flex-wrap: wrap; gap: 10px; margin: 14px 0;">
                <select id="select-facultate-orar" style="padding: 8px 12px; border-radius: 6px; border: 1px solid #003366; font-size: 14px; min-width: 260px;">
                    ${Object.keys(detaliiFacultati).map(nume => `<option value="${nume}">${nume}</option>`).join('')}
                </select>
                <select id="select-zi-orar" style="padding: 8px 12px; border-radius: 6px; border: 1px solid #003366; font-size: 14px;">
                    <option value="Toate">Toată săptămâna (Luni–Vineri)</option>
                    ${zileSaptamana.map(zi => `<option value="${zi}">${zi}</option>`).join('')}
                </select>
                <button id="btn-deschide-orar-modal" type="button" style="background-color: #e6a817; color: #003366; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: bold;">Deschide în modal</button>
            </div>
            <div id="orar-sectiune-container"></div>
        `;
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            mainEl.insertBefore(orarSection, contactSection);
        } else {
            mainEl.appendChild(orarSection);
        }
    }

    // Fereastră modală pentru Detalii și Orar
    const modal = document.createElement('div');
    modal.id = 'facultate-modal';
    modal.style.cssText = `
        display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0, 0, 0, 0.6); justify-content: center; align-items: center; z-index: 1000;
    `;
    modal.innerHTML = `
        <div style="background: #fff; padding: 25px; border-radius: 10px; max-width: 680px; width: 92%; max-height: 85vh; overflow-y: auto; box-shadow: 0 5px 15px rgba(0,0,0,0.3); position: relative;">
            <button id="close-modal" type="button" style="position: absolute; top: 12px; right: 15px; background: none; border: none; font-size: 24px; cursor: pointer; color: #333;">&times;</button>
            <h3 id="modal-titlu" style="color: #003366; margin-bottom: 12px; padding-right: 25px;"></h3>
            <div id="modal-continut" style="color: #333; margin-bottom: 20px; line-height: 1.5;"></div>
            <a id="modal-link" href="#" target="_blank" rel="noopener noreferrer" style="display: inline-block; background: #0055a5; color: #fff; padding: 10px 18px; text-decoration: none; border-radius: 5px; font-weight: bold;">Deschide link-ul oficial</a>
        </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => { modal.style.display = 'none'; };
    document.getElementById('close-modal').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    const renderOrarTable = (orarRows, ziSelectata = "Toate") => {
        const ordineaZilelor = { "Luni": 1, "Marți": 2, "Miercuri": 3, "Joi": 4, "Vineri": 5 };
        const filtrate = (ziSelectata === "Toate" ? orarRows : orarRows.filter(r => r.zi === ziSelectata))
            .slice()
            .sort((a, b) => (ordineaZilelor[a.zi] || 99) - (ordineaZilelor[b.zi] || 99) || a.interval.localeCompare(b.interval));

        const rowsHtml = filtrate.map(r => `
            <tr>
                <td style="padding: 8px; border: 1px solid #ddd;"><strong>${r.zi}</strong></td>
                <td style="padding: 8px; border: 1px solid #ddd;">${r.interval}</td>
                <td style="padding: 8px; border: 1px solid #ddd;">${r.activitate}</td>
                <td style="padding: 8px; border: 1px solid #ddd;">${r.sala}</td>
            </tr>
        `).join('');

        return `
            <p style="font-size: 13px; color: #666; margin-bottom: 10px;">Program săptămânal orientativ (Luni–Vineri, exemplu pentru proiect):</p>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; background: #fff;">
                <thead>
                    <tr style="background: #f0f4f8; color: #003366; text-align: left;">
                        <th style="padding: 8px; border: 1px solid #ddd;">Zi</th>
                        <th style="padding: 8px; border: 1px solid #ddd;">Interval</th>
                        <th style="padding: 8px; border: 1px solid #ddd;">Disciplină / Activitate</th>
                        <th style="padding: 8px; border: 1px solid #ddd;">Sală</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>
        `;
    };

    const deschideOrarModal = (numeFacultate) => {
        const info = detaliiFacultati[numeFacultate];
        if (!info) return;
        document.getElementById('modal-titlu').textContent = `Orar săptămânal — ${numeFacultate}`;
        document.getElementById('modal-continut').innerHTML = renderOrarTable(info.orar, "Toate");
        const linkEl = document.getElementById('modal-link');
        linkEl.href = info.orarUrl;
        linkEl.textContent = 'Vezi orarul oficial USV';
        modal.style.display = 'flex';
    };

    // Actualizare tabel în secțiunea #orar la schimbarea facultății sau a zilei
    const selectOrar = document.getElementById('select-facultate-orar');
    const selectZi = document.getElementById('select-zi-orar');
    const containerOrarSectiune = document.getElementById('orar-sectiune-container');
    const btnOrarModal = document.getElementById('btn-deschide-orar-modal');

    const actualizeazaSectiuneOrar = () => {
        if (!selectOrar || !containerOrarSectiune) return;
        const info = detaliiFacultati[selectOrar.value];
        const ziCurenta = selectZi ? selectZi.value : "Toate";
        if (info) {
            containerOrarSectiune.innerHTML = renderOrarTable(info.orar, ziCurenta);
        }
    };

    if (selectOrar) {
        selectOrar.addEventListener('change', actualizeazaSectiuneOrar);
    }
    if (selectZi) {
        selectZi.addEventListener('change', actualizeazaSectiuneOrar);
    }
    actualizeazaSectiuneOrar();

    if (btnOrarModal && selectOrar) {
        btnOrarModal.addEventListener('click', () => deschideOrarModal(selectOrar.value));
    }

    // 3. Navigare interactivă pentru butoanele din meniu (inclusiv butonul Orar)
    const navLinks = document.querySelectorAll('nav ul li a');
    const sections = document.querySelectorAll('main section');

    navLinks.forEach(link => {
        link.style.display = 'inline-block';
        link.style.padding = '8px 16px';
        link.style.borderRadius = '6px';
        link.style.transition = 'all 0.3s ease';
        link.style.cursor = 'pointer';

        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);

                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }

                navLinks.forEach(l => l.classList.remove('active-nav'));
                link.classList.add('active-nav');
            }
        });
    });

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active-nav');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active-nav');
            }
        });
    });

    // 4. Adăugarea butoanelor „Detalii” și „Orar” la fiecare facultate
    const listaFacultati = document.querySelectorAll('#facultati ul li');

    listaFacultati.forEach(item => {
        const numeFacultate = item.textContent.trim();
        const info = detaliiFacultati[numeFacultate] || {
            descriere: "Informații despre programele de licență și masterat ale acestei facultăți.",
            site: "https://usv.ro/",
            orarUrl: "https://orar.usv.ro/",
            orar: []
        };

        item.style.display = 'flex';
        item.style.justifyContent = 'space-between';
        item.style.alignItems = 'center';
        item.style.gap = '12px';
        item.style.padding = '10px 0';
        item.style.borderBottom = '1px solid #e0e0e0';

        const btnGroup = document.createElement('div');
        btnGroup.style.cssText = 'display: flex; gap: 8px; flex-shrink: 0;';

        const btnDetalii = document.createElement('button');
        btnDetalii.textContent = 'Detalii';
        btnDetalii.type = 'button';
        btnDetalii.style.cssText = `
            background-color: #003366; color: white; border: none; padding: 6px 12px;
            border-radius: 5px; cursor: pointer; font-size: 14px;
        `;

        const btnOrar = document.createElement('button');
        btnOrar.textContent = 'Orar';
        btnOrar.type = 'button';
        btnOrar.style.cssText = `
            background-color: #e6a817; color: #003366; border: none; padding: 6px 12px;
            border-radius: 5px; cursor: pointer; font-size: 14px; font-weight: bold;
        `;

        btnDetalii.addEventListener('click', () => {
            document.getElementById('modal-titlu').textContent = numeFacultate;
            document.getElementById('modal-continut').innerHTML = `<p>${info.descriere}</p>`;
            const linkEl = document.getElementById('modal-link');
            linkEl.href = info.site;
            linkEl.textContent = 'Vizitează site-ul facultății';
            modal.style.display = 'flex';
        });

        btnOrar.addEventListener('click', () => deschideOrarModal(numeFacultate));

        btnGroup.appendChild(btnDetalii);
        btnGroup.appendChild(btnOrar);
        item.appendChild(btnGroup);
    });
});
