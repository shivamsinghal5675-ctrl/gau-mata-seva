import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Donation {
    id: bigint;
    name?: string;
    message?: string;
    timestamp: string;
    amount: bigint;
}
export interface backendInterface {
    getDonations(): Promise<Array<Donation>>;
    submitDonation(name: string | null, amount: bigint, message: string | null): Promise<bigint>;
}
