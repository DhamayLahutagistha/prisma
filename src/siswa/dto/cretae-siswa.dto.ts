import { Type } from "class-transformer";
import { IsAlpha, isNotEmpty, IsNotEmpty, IsNumber, IsString, Min } from "class-validator";

export class CreateSiswaDto {
    @IsNotEmpty()
    @IsString()
    nisn: string;

    @IsNotEmpty()
    @IsString()
    nama: string;

    @IsNotEmpty()
    @IsNumber()
    @Type(()=>Number)
    @Min(1)
    age: number;

    @IsNotEmpty()
    @IsString()
    address: string;
}