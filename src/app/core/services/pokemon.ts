import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { from, Observable } from 'rxjs';
import { map, mergeMap, toArray } from 'rxjs/operators';
import { Pokemon } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getPokemonList(limit = 200, concurrency = 10): Observable<Pokemon[]> {
    const listUrl = `${this.baseUrl}/pokemon?limit=${limit}`;

    return this.http.get<{ results: { name: string; url: string }[] }>(listUrl).pipe(
      map(resp => resp.results || []),

      mergeMap(results =>
        from(results).pipe(
          mergeMap(
            (r) =>
              this.http.get<any>(r.url).pipe(
                map(details => {
                  const image =
                    details?.sprites?.other?.['official-artwork']?.front_default ||
                    details?.sprites?.front_default ||
                    null;

                  const types: string[] = (details?.types || []).map((t: any) => t.type.name);

                  const pokemon: Pokemon = {
                    id: details.id,
                    name: details.name,
                    image: image,
                    types
                  };
                  return pokemon;
                })
              ),
            concurrency
          ),
          toArray()
        )
      )
    );
  }

  getPokemonByNameOrId(nameOrId: string | number): Observable<Pokemon> {
    return this.http.get<any>(`${this.baseUrl}/pokemon/${nameOrId}`).pipe(
      map(details => {
        const image =
          details?.sprites?.other?.['official-artwork']?.front_default ||
          details?.sprites?.front_default ||
          null;
        return {id: details.id, name: details.name, image: image, types: (details.types || []).map((t: any) => t.type.name)} as Pokemon;
      })
    );
  }
}
