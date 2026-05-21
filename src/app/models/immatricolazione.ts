export interface Immatricolazione {
    id?: number;
    targa: string;
    numeroTelaio: string;
    dataImmatricolazione: string;
    comuneImmatricolazione: string;
    codiceFiscaleProprietario?: string;
    partitaIvaProprietario?: string;
    classeVeicolo: string;
    scadenzaRevisione: string;
    radiato: boolean;
    eliminato?: boolean;
}
