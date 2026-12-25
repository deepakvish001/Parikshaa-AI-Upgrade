import java.io.*;
import java.util.*;

public class Main {
    // ops[i] = {type, r}. Return the answers of types 4 and 5 in order.
    static List<Long> cloakRoom(int m, int q, int[][] ops) {
        int[] own = new int[m + 1];
        int[] stamp = new int[m + 1];
        int checks = 0;
        long groups = 0, singles = 0;
        List<Long> answers = new ArrayList<>();
        for (int[] op : ops) {
            int kind = op[0], r = op[1];
            if (kind == 1) {
                if (stamp[r] != checks) {
                    stamp[r] = checks;
                    own[r] = 0;
                }
                own[r]++;
                singles++;  // viz: put
            } else if (kind == 2) {
                groups++;  // viz: group
            } else if (kind == 3) {
                checks++;
                groups = 0;
                singles = 0;
            } else if (kind == 4) {
                long mine = stamp[r] == checks ? own[r] : 0;
                answers.add(mine + groups);  // viz: ask
            } else {
                answers.add(singles + groups * m);  // viz: room
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), q = in.nextInt();
        int[][] ops = new int[q][2];
        for (int i = 0; i < q; i++) {
            ops[i][0] = in.nextInt();
            if (ops[i][0] == 1 || ops[i][0] == 4) ops[i][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long x : cloakRoom(m, q, ops)) out.append(x).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
