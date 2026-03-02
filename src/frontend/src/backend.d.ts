import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface backendInterface {
    getAllNotes(): Promise<Array<[string, string]>>;
    getNote(lessonId: string): Promise<string | null>;
    saveNote(lessonId: string, note: string): Promise<void>;
}
