import java.io.*;
import java.util.*;

public class Main {
    // Return n - 1 pairs, or null.
    static int[][] buildLine(int n, int D, int L) {
        int extra = n - D - 1, branches = L - 2, half = D / 2;
        if (branches > extra || (long) branches * half < extra) return null;
        int[][] edges = new int[n - 1][];
        int count = 0;
        for (int v = 1; v <= D; v++) edges[count++] = new int[] {v, v + 1};  // viz: line
        int node = D + 1;
        for (int i = 0; i < branches; i++) {
            int length = extra / branches + (i < extra % branches ? 1 : 0);
            int at = half + 1;
            for (int j = 0; j < length; j++) {
                node++;
                edges[count++] = new int[] {at, node};  // viz: branch
                at = node;
            }
        }
        return edges;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), D = in.nextInt(), L = in.nextInt();
        int[][] edges = buildLine(n, D, L);
        if (edges == null) {
            System.out.println(-1);
        } else {
            StringBuilder out = new StringBuilder();
            for (int[] e : edges) out.append(e[0]).append(' ').append(e[1]).append('\n');
            System.out.print(out);
        }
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
