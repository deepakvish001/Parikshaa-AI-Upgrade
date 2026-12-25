import java.io.*;
import java.util.*;

public class Main {
    static void link(int[][] near, int x, int y) {
        near[x][near[x][0] != 0 ? 1 : 0] = y;
    }

    // at[i] is the track of wagon i + 1; cmds[i] = {type, a, b}. Return the answers of type 3.
    static List<Integer> runYard(int n, int k, int[] at, int q, int[][] cmds) {
        // TODO: your code here
        return new ArrayList<>();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
