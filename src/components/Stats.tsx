import Avatar from "./Avatar.tsx";
import {useDispatch} from "react-redux";
import {changeStats} from "../features/stats/statsSlice.ts";
import {useAppSelector} from "../app/hooks.ts";
import * as constants from "../utils/constants.ts";

const Stats = () => {
    const {followers, following} = useAppSelector(state => state.stats);
    const {name} = useAppSelector(state => state.user);
    const dispatch = useDispatch();

    return (
        <div className={'user-stats'}>
            <div>
                <Avatar/>
                {name}
            </div>
            <div className={'stats'}>
                <div
                    onClick={() => dispatch(changeStats(constants.followers, 1))}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch(changeStats(constants.followers, -1));
                    }}
                >Followers: {followers}</div>
                <div
                    onClick={() => dispatch(changeStats(constants.following, 1))}
                    onContextMenu={(e) => {
                        e.preventDefault();
                        dispatch(changeStats(constants.following, -1));
                    }}
                >Following: {following}</div>
            </div>
        </div>
    );
};

export default Stats;