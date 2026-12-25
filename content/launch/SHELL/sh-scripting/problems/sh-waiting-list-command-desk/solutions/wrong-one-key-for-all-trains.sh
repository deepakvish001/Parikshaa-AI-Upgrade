#!/bin/bash
export LC_ALL=C

declare -A slot size known
who=()
where=()
order=()

handle() {
    local command=$1 train=$2 name k line=
    shift 2
    case $command in
        book)
            if [[ -z ${known[$train]} ]]; then
                known[$train]=1
                order+=("$train")
            fi
            for name in "$@"; do
                if [[ -z ${slot[$name]} ]]; then
                    who+=("$name")
                    where+=("$train")
                    slot[$name]=${#who[@]}
                    slot[$train,$name]=${#who[@]}
                    size[$train]=$((${size[$train]:-0} + 1))
                fi
            done
            echo "$train ${size[$train]:-0}"
            ;;
        cancel)
            for name in "$@"; do
                k=${slot[$train,$name]}
                if [[ -n $k ]]; then
                    who[k - 1]=
                    unset 'slot[$train,$name]'
                    size[$train]=$((${size[$train]} - 1))
                fi
            done
            echo "$train ${size[$train]:-0}"
            ;;
        show)
            for ((k = 0; k < ${#who[@]}; k++)); do
                if [[ ${where[k]} == "$train" && -n ${who[k]} ]]; then
                    line+=${line:+,}${who[k]}
                fi
            done
            echo "${line:-EMPTY}"
            ;;
    esac
}

report() {
    local train
    for train in "${order[@]}"; do
        echo "$train ${size[$train]:-0}"
    done
}

read -r q
for ((i = 0; i < q; i++)); do
    IFS=, read -r -a fields
    handle "${fields[@]}"
done
report
