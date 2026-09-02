$(document).ready(function(){

    let show = "https://jsonplaceholder.typicode.com/users"

    async function cargarUsuarios(){
        // $.ajax({
        //     type: "GET",
        //     url: show,
        //     dataType: "json",
        //     success: function(users){
        //         console.log(users)
        //         users.forEach(function (user) {
        //             $('#usersTable').append(`
        //                 <tr>
        //                     <td class="user" data-id="${user.id}">${user.name}</td>
        //                     <td>${user.email}</td>
        //                     <td>${user.company.name}</td>
        //                 </tr>    
        //             `)
        //         })
        //     }
        // })
        try {

            const response = await axios.get(show);

            const users = response.data;

            users.forEach(function (user) {
                $('#usersTable').append(`
                    <tr>
                        <td class="user" data-id="${user.id}">${user.name}</td>
                        <td>${user.email}</td>
                        <td>${user.company.name}</td>
                    </tr>    
                `);
            });
        } catch (error) {
            console.log(`Error al cargar: ${error}`);
        }
    }
    
    cargarUsuarios();

    $('#searchUser').on('input', function () {

    let search = $(this).val().toLowerCase();

    $('#usersTable tr').each(function () {

        let name = $(this).find('.user').text().toLowerCase();

        if (name.includes(search)) {
            $(this).show();
        } else {
            $(this).hide();
        }

    });

});

    $(document).on('click', '.user', async function(){

        let id = $(this).data('id')

        try {
            
            const response = await axios.get(show + "/" + id);

            const resultado = response.data;

            console.log(resultado)

            alert(`
                phone: ${resultado.phone}
                address: ${resultado.address.street}, ${resultado.address.suite}, ${resultado.address.city}
            `);

        } catch (error) {
            console.log(`Error al cargar: ${error}`)
        }
    })

    

})