export default class Validations{
    static minLength(name, minLength){
        if(name.length < minLength){
            return false;
        }else{
            return true;
        }
    } 
}