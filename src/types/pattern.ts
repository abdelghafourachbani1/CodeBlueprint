export interface Category {
    slug : string;
    title : string;
    description : string;
}

export interface Pattern {
    slug : string;
    title : string;
    category : string;
    description : string ;
    problem : string;
    principle : string ;
    example : string ;
    advantages : string[];
    limitations : string[];
    useCases : string[];
}