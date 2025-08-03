// --- Model Data ---
const modelData = {
    intercept: -8.1068862873,
    riskLevels: [
        { level: 1, cutoff: 0.000182738 },
        { level: 2, cutoff: 0.000361508 },
        { level: 3, cutoff: 0.000665712 },
        { level: 4, cutoff: 0.00105589 },
        { level: 5, cutoff: 0.001695538 },
        { level: 6, cutoff: 0.004148233 }
    ],
    variables: {
        cus_age_grp: {
            bins: [23, 26, 27, 29, 30, 32, 33, 35, 38],
            coeffs: [-0.041528614, 0.067932227, 0.125920375, 0.130300807, 0.049048393, -0.136340387, -0.181829774, -0.961844874, -0.322507538, -0.322507538]
        },
        relationship_age_grp: {
            bins: [8, 28, 46, 65, 82, 95, 110, 130, 156],
            coeffs: [-0.10686287, 0.05460045, 0.40248592, 0.311028142, 0.179786027, -0.02826621, -0.10337628, -0.648409515, -0.648409515, -0.648409515]
        },
        total_revenue_grp: {
            bins: [4476, 5984.64, 6860, 8364, 10414.07, 11172, 12009.84],
            coeffs: [0.060196272, 0.060196272, 0.428490666, 0.208914062, 0.149083171, -1.19658311, -0.393648278, -0.940183432]
        },
        approved_limit_grp: {
            bins: [1398.7, 3198.62, 5995, 9497.7, 13890, 19395, 26110, 49925],
            coeffs: [-1.146829341, -1.12058546, -0.940183432, -1.22934615, -1.79740828, -1.631656348, -1.452466234, -0.888766325, 1.452466023]
        },
        inst_amt_grp: {
            bins: [24.3, 52.05, 74.28, 114.24, 159.82, 218.93, 282.04, 357.67, 465.11],
            coeffs: [-0.659774613, -0.01299309, 0.544760285, 1.096004995, 0.954652075, 1.213677907, 1.303075, 1.550852774, 1.550852774, 1.550852774]
        },
        tenure_grp: {
            bins: [67, 77, 95, 119],
            coeffs: [-0.163938677, 0.027908578, -0.778118731, 0.039736016, -0.469105746]
        },
        prn_amt_grp: {
            bins: [1098, 2699, 7990, 11992.56, 16892.71, 22997.66, 32296.84],
            coeffs: [3.70676602, 3.988709712, 4.0658290736, 3.903390373, 3.610655969, 3.984213118, 2.469105746, -0.16938677]
        },
        payment_amt_grp: {
            bins: [8.61, 31.14, 61.46, 103.78, 158.81, 236.12, 335.47],
            coeffs: [2.817825, 0.473570219, 0.640139722, -0.15144688, -0.96490452, -0.629921812, -1.218991517, 0.08819298]
        },
        outstanding_grp: {
            bins: [801.73, 2046.87, 3932.21, 6663.69, 10421.26, 15389.01, 21578.34, 36233.68, 36417.28],
            coeffs: [0.08819298, 0.0410435, -0.120754482, -0.292798633, -0.33217841, -0.739162998, -0.408378194, -0.638395533, -0.194680577, -0.194680577]
        }
    }
};

function getBin(value, bins, coeffs) {
    for (let i = 0; i < bins.length; i++) {
        if (value <= bins[i]) {
            return { label: `<=${bins[i]}`, coeff: coeffs[i] };
        }
    }
    return { label: `>${bins[bins.length - 1]}`, coeff: coeffs[coeffs.length - 1] };
}

function updateTableRow(varName, infoValue) {
    const { bins, coeffs } = modelData.variables[varName];
    const binResult = getBin(infoValue, bins, coeffs);
    document.getElementById(`info-${varName}`).textContent = infoValue.toFixed(2);
    document.getElementById(`input-${varName}`).textContent = binResult.label;
    document.getElementById(`coeff-${varName}`).textContent = binResult.coeff.toString();
    document.getElementById(`est-${varName}`).textContent = binResult.coeff.toString();
    return binResult.coeff;
}

function updateScorecardInfo() {
    const clientName = document.getElementById('client-name').value;
    const cif = document.getElementById('cif').value;
    document.getElementById('display-client-name').textContent = clientName || 'ClientName';
    document.getElementById('display-cif').textContent = cif || '#######';
}

function setKhmerDate() {
    const el = document.getElementById('current-date-display');
    if (!el) return;
    const months = ['មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា', 'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'];
    const now = new Date();
    el.textContent = `ថ្ងៃខែឆ្នាំធ្វើបច្ចុប្បន្នភាព៖ ថ្ងៃទី${now.getDate()} ខែ${months[now.getMonth()]} ឆ្នាំ${now.getFullYear()}`;
}

function runAllCalculations() {
    updateScorecardInfo();
    const dob = document.getElementById('client-dob').value;
    const openDate = document.getElementById('bank-act-open-date').value;
    const income = parseFloat(document.getElementById('annual-income').value) || 0;
    const loanSize = parseFloat(document.getElementById('loan-size-usd').value) || 0;
    const tenure = parseFloat(document.getElementById('loan-tenure').value) || 0;
    const rate = parseFloat(document.getElementById('rate-per-year').value) / 100 || 0;
    const today = new Date();
    const age = dob ? Math.floor((today - new Date(dob)) / (365.25 * 24 * 3600 * 1000)) : 0;
    const relMonths = openDate ? Math.round((today - new Date(openDate)) / (365.25 * 24 * 3600 * 1000) * 12) : 0;
    let instAmt = 0;
    const rMonthly = rate / 12;
    if (loanSize > 0 && tenure > 0 && rMonthly > 0) {
        instAmt = (loanSize * rMonthly) / (1 - Math.pow(1 + rMonthly, -tenure));
    }
    const paymentAmt = instAmt;
    const outstanding = instAmt * tenure;
    let totalScore = modelData.intercept;
    totalScore += updateTableRow('cus_age_grp', age);
    totalScore += updateTableRow('relationship_age_grp', relMonths);
    totalScore += updateTableRow('total_revenue_grp', income);
    totalScore += updateTableRow('approved_limit_grp', loanSize);
    totalScore += updateTableRow('inst_amt_grp', instAmt);
    totalScore += updateTableRow('tenure_grp', tenure);
    totalScore += updateTableRow('prn_amt_grp', loanSize);
    totalScore += updateTableRow('payment_amt_grp', paymentAmt);
    totalScore += updateTableRow('outstanding_grp', outstanding);
    const finalScore = Math.exp(totalScore) / (1 + Math.exp(totalScore));
    document.getElementById('final-score').value = finalScore.toFixed(10);
    let level = 'risk_level_7';
    for (const l of modelData.riskLevels) {
        if (finalScore <= l.cutoff) {
            level = `risk_level_${l.level}`;
            break;
        }
    }
    document.getElementById('risk-level').value = level;
}

document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('intercept-value').textContent = modelData.intercept.toString();
    document.getElementById('est-intercept-value').textContent = modelData.intercept.toString();
    setKhmerDate();
    runAllCalculations();
    const fields = [
        'client-name', 'cif', 'client-dob', 'bank-act-open-date',
        'annual-income', 'loan-size-usd', 'loan-tenure', 'rate-per-year'
    ];
    fields.forEach(id => {
        document.getElementById(id)?.addEventListener('input', runAllCalculations);
    });
    document.getElementById('btnDelete')?.addEventListener('click', () => {
        fields.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        runAllCalculations();
    });
    document.getElementById('btnHome')?.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
    
    // --- FIXED: Toast Notification Logic ---
    const toast = document.getElementById('toast-notification');
    const toastMessage = document.getElementById('toast-message');
    let toastTimeout;

    function showToast(message) {
        if (toastTimeout) {
            clearTimeout(toastTimeout);
        }
        toastMessage.textContent = message;
        toast.classList.add('show');
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000); // Hide after 3 seconds
    }

    document.getElementById('btnSave')?.addEventListener('click', () => {
        try {
            const clientData = {
                clientName: document.getElementById('client-name').value,
                cif: document.getElementById('cif').value,
                dob: document.getElementById('client-dob').value,
                openDate: document.getElementById('bank-act-open-date').value,
                loanSize: document.getElementById('loan-size-usd').value,
                tenure: document.getElementById('loan-tenure').value,
                rate: document.getElementById('rate-per-year').value,
                income: document.getElementById('annual-income').value,
                finalScore: document.getElementById('final-score').value,
                riskLevel: document.getElementById('risk-level').value,
            };
            let database = JSON.parse(localStorage.getItem('staffLoanData')) || [];
            database.push(clientData);
            localStorage.setItem('staffLoanData', JSON.stringify(database));
            showToast('Client data saved successfully!');
        } catch (error) {
            console.error("Failed to save data:", error);
            showToast('Error: Could not save data.');
        }
    });

    document.getElementById('btnList')?.addEventListener('click', () => {
        window.location.href = 'staff-loan-list.html';
    });
});
