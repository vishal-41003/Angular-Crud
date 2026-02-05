import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { isObservable, Observable } from "rxjs";
import { User } from "./user.modul";




@Injectable({
    providedIn:'root'
})

export class userServices{

    private apiUrl='http://localhost:3000/users';

    constructor(private http:HttpClient){}

    getUsers():Observable<User[]>{
        return this.http.get<User[]>(this.apiUrl);
    }

    addUsers(user:User):Observable<User>{
        return this.http.post<User>(this.apiUrl,user);
    }

    updateUser(user:User):Observable<User>{
        return this.http.put<User>(`${this.apiUrl}/${user.id}`,user)
    }

    deleteUsers(id:number):Observable<void>{
        return this.http.delete<void>(`${this.apiUrl}/${id}`)
    }
}
