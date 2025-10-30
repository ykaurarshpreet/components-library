import Button from "./Button";

export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    avatarUrl?: string;
}

export interface UserProfileCardProps {
    user: User;
    showEmail?: boolean;
    showRole?: boolean;
    onEdit?: (userId: string) => void;
    children?: React.ReactNode;
}

function UserProfileCard({user, showEmail=true, showRole=true, onEdit, children}: UserProfileCardProps){
    return (
        <div className="bg-white w-90 text-black text-center rounded-lg p-5">
            <div className="flex mb-5 text-black justify-center items-center ">
            <img src={user.avatarUrl} alt="user-avatar" width="100" className="mr-2"/>
             <div className="flex flex-col text-center">
            <div className="font-bold">{user.name}</div>
            <div>{ showEmail ? user.email: null}</div>
            <div>{ showRole ? user.role: null}</div>
            </div>
        </div>
             {onEdit && (
        <Button text="Edit" className="w-80 bg-blue-700 text-white"></Button>
      )}
           
       <div>{children}</div>
        
    </div>
    );
}

export default UserProfileCard;