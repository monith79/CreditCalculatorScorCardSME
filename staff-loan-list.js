document.addEventListener('DOMContentLoaded', function () {
    const clientList = document.getElementById('client-list');

    // This is a placeholder for a real database.
    // We'll use localStorage for this example.
    const database = JSON.parse(localStorage.getItem('staffLoanData')) || [];

    function renderTable() {
        clientList.innerHTML = ''; // Clear existing table data
        database.forEach(client => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${client.clientName}</td>
                <td>${client.cif}</td>
                <td>${client.dob}</td>
                <td>${client.openDate}</td>
                <td>${client.loanSize}</td>
                <td>${client.tenure}</td>
                <td>${client.rate}</td>
                <td>${client.income}</td>
                <td>${client.finalScore}</td>
                <td>${client.riskLevel}</td>
            `;
            clientList.appendChild(row);
        });
    }

    renderTable();

    document.getElementById('btnBack')?.addEventListener('click', () => {
        window.location.href = 'staff-loan.html';
    });
});
