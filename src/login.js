const users = [
    {
        id: 1,
        name: 'Suellen',
        email: 'usercredenciaiscorretas@gmail.com',
        password: 'credenciaiscorreta',
        expired: false
    },
    {
        id: 2,
        name: 'Lilian',
        email: 'usercredenciais@incorretas.com',
        password: 'credenciaisincorretas',
        expired: false
    },
    {
        id: 3,
        name: 'Everton',
        email: 'usercontaexpirada@gmail.com',
        password: 'expirado',
        expired: true
    },
];

export function signIn(providedEmail, providedPassword){
    
    if(!providedEmail || !providedPassword){
        throw new Error('Insira email e senha');
    }

    for(let i = 0; i < users.length; i++ ){
        
        if(providedEmail === users[i].email){

            if( providedPassword !== users[i].password){

                throw new Error('Email ou senha inválidos');
            
            }

            if(users[i].expired === true){

                return 'Conta expirada';
            
            }

            return 'Login Realizado com sucesso';

        };    
    };

    throw new Error('Usuário com as credenciais inseridas não existe.');

};
