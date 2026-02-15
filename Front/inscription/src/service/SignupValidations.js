import Validations from "./Validations";

export default class SignupValidations{
    constructor(mot_passe, pseudo){
        this.mot_passe = mot_passe;
        this.pseudo = pseudo;
    }
    checkValidations(){
        let errors = [];
        if(!Validations.minLength(this.mot_passe, 6)){
           errors['mot_passe'] = 'Mot de passe inferieur 6 characters' 
        }
        return errors;
    }
}