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
        <div>
            <div className="flex mb-5">
            <img src={user.avatarUrl} alt="user-avatar" width="50" className="mr-2"/>
            <div>{user.name}</div>
            <div>{ showEmail ? user.email: null}</div>
            <div>{ showRole ? user.role: null}</div>
        </div>
             {onEdit && (
        <Button text="Edit" className="w-full"></Button>
      )}
           
       <div>{children}</div>
        
    </div>
    );
}

export default UserProfileCard;