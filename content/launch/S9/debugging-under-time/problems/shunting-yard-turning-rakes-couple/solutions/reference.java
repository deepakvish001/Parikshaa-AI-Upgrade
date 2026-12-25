import java.io.*;
import java.util.*;

public class Main {
    static void link(int[][] near, int x, int y) {
        near[x][near[x][0] != 0 ? 1 : 0] = y;
    }

    // at[i] is the track of wagon i + 1; cmds[i] = {type, a, b}. Return the answers of type 3.
    static List<Integer> runYard(int n, int k, int[] at, int q, int[][] cmds) {
        int[][] near = new int[n + 1][2];
        int[] front = new int[k + 1];
        int[] back = new int[k + 1];
        for (int wagon = 1; wagon <= n; wagon++) {
            int t = at[wagon - 1];
            if (front[t] != 0) {
                link(near, back[t], wagon);
                link(near, wagon, back[t]);
            } else {
                front[t] = wagon;
            }
            back[t] = wagon;
        }
        List<Integer> answers = new ArrayList<>();
        for (int[] c : cmds) {
            int kind = c[0], a = c[1], b = c[2];
            if (kind == 1) {
                if (front[a] == 0) continue;
                if (front[b] != 0) {
                    link(near, back[b], front[a]);  // viz: couple
                    link(near, front[a], back[b]);
                } else {
                    front[b] = front[a];
                }
                back[b] = back[a];
                front[a] = 0;
                back[a] = 0;
            } else if (kind == 2) {
                int old = front[a]; front[a] = back[a]; back[a] = old;  // viz: turn
            } else {
                int x = front[a];
                answers.add(x);  // viz: send
                if (x == 0) continue;
                int y = near[x][0] != 0 ? near[x][0] : near[x][1];
                if (y != 0) near[y][near[y][0] == x ? 0 : 1] = 0;
                else back[a] = 0;
                front[a] = y;
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), q = in.nextInt();
        int[] at = new int[n];
        for (int i = 0; i < n; i++) at[i] = in.nextInt();
        int[][] cmds = new int[q][3];
        for (int i = 0; i < q; i++) {
            cmds[i][0] = in.nextInt();
            cmds[i][1] = in.nextInt();
            if (cmds[i][0] == 1) cmds[i][2] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : runYard(n, k, at, q, cmds)) out.append(x).append('\n');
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
