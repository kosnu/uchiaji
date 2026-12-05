type Preparation = { ingredients: string; steps: string }
export type Recipe = { title: string; original: Preparation; personal?: Preparation }
