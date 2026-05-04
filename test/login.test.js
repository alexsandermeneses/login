import { signIn } from "../src/login.js";
import assert from "node:assert";

describe('Teste para validar o login', () => {

    it('Deve validar se o usuário foi logado com successo',() =>{

        //Arrange
        const providedEmail = 'usercredenciaiscorretas@gmail.com';
        const providedPassword = 'credenciaiscorreta';
        const expectedMessage = 'Login Realizado com sucesso';
        
        //Act
        const loginSuccess = signIn(providedEmail, providedPassword);
        
        //Assert
        assert.equal(loginSuccess, expectedMessage);
    });

    it('Deve validar se o usuário informou a senha errada', () =>{
        
        //Arrange
        const providedEmail = 'usercredenciaisincorretas.com';
        const providedPassword = 'credenciais';
        const expectedMessage = 'Email ou senha inválidos';
        
        //Act && Assert
        assert.throws(() => {

            signIn(providedEmail, providedPassword);
        
        },{
        
            message : expectedMessage
        
        });

    });

    it('Deve validar que a conta está expirada', () =>{

        //Arrange
        const providedEmail = 'usercontaexpirada@gmail.com';
        const providedPassword = 'expirado';
        const expectedMessage = 'Conta expirada';
        
        //Act
        const expired = signIn(providedEmail, providedPassword);
        
        //Assert
        assert.equal(expired, expectedMessage);
    });

    it('Deve validar se existe uma conta com as credenciais inseridas',() =>{

        //Arrange
        const providedEmail = 'emailnaoexiste@outlook.com';
        const expectedMessage = 'Usuário com as credenciais inseridas não existe.';

        //Act && Assert
        assert.throws(()=>{
           
            signIn(providedEmail);
        
        },{
           
            message: expectedMessage
        
        });
    });
});