export const Levels= [
    {id:1,  name:'L1', description: 'First Year'},
    {id:2,  name:'L2', description:'Second Year'},
    {id:3,  name:'L3', description:'Third Year'},
]

export const Specialities= [
    {id:1,  name:'WDIT', description: 'Web Digital and IT'},
    {id:2,  name:'HR', description:'Human Resource'},
    {id:3,  name:'ACC', description:'Accountancing'},
    {id:4,  name:'BAF', description: 'Banking and Finance'},
    {id:2,  name:'LT', description:'Logistic and Transport'},
   
]


export const Sports= [
    {id:1,  name:'FootBall', description: 'FootBall', individual: false},
    {id:2,  name:'BasketBall', description:'BasketBall', individual: false},
    {id:3,  name:'Tennis', description:'Tennis', individual: true},
    {id:1,  name:'Swimming', description: 'Swimming', individual: true},
]
   

export const Users= [
    {id:1,  name:'John Doe', role:'Administration', language:'English', password:'password123', defaultTheme: 'light'},
    {id:1,  name:'Jane Smith', role:'Student', language:'French', password:'password456',  defaultTheme: 'dark'},
    {id:1,  name:'Alice Johnson', role:'Coach', language:'English', password:'password789',  defaultTheme: 'light'},
    {id:1,  name:'Ndome Messia', role:'Student', language:'English', password:'password321',  defaultTheme: 'dark'},
   ]

   export const athletes= [
    {id:1,  name:'John Doe', gender:'Male', age:'30', levelID:'3', specialityID: '1', enrolledSports:[]},
    {id:1,  name:'Jane Smith', role:'Student', language:'French', password:'password456',  defaultTheme: 'dark'},
    {id:1,  name:'Alice Johnson', role:'Coach', language:'English', password:'password789',  defaultTheme: 'light'},
    {id:1,  name:'Ndome Messia', role:'Student', language:'English', password:'password321',  defaultTheme: 'dark'},
   ]