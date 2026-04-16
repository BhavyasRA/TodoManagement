export declare class CreateProfileImageDto {
    url: string;
    userId: string;
}
declare const UpdateProfileImageDto_base: import("@nestjs/mapped-types").MappedType<Partial<CreateProfileImageDto>>;
export declare class UpdateProfileImageDto extends UpdateProfileImageDto_base {
}
export {};
