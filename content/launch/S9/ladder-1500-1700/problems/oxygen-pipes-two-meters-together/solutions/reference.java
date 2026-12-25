import java.io.*;
import java.util.*;

public class Main {
    static int stuckGroups(long[] a, long[] b, int[][] pipes) {
        int n = a.length;
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i < n; i++) near.add(new ArrayList<>());
        for (int[] p : pipes) {
            near.get(p[0] - 1).add(p[1] - 1);
            near.get(p[1] - 1).add(p[0] - 1);
        }
        int[] colour = new int[n];
        int[] stack = new int[n];
        int stuck = 0;
        for (int start = 0; start < n; start++) {
            if (colour[start] != 0) continue;
            colour[start] = 1;
            int top = 0;
            stack[top++] = start;
            long same = 0, total = 0;
            boolean odd = false;
            while (top > 0) {
                int u = stack[--top];
                same += colour[u] * (b[u] - a[u]);  // viz: ward
                total += b[u] - a[u];
                for (int v : near.get(u)) {
                    if (colour[v] == 0) {
                        colour[v] = -colour[u];
                        stack[top++] = v;
                    } else if (colour[v] == colour[u]) {
                        odd = true;
                    }
                }
            }
            if (odd ? total % 2 != 0 : same != 0) stuck++;
        }
        return stuck;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        long[] a = new long[n], b = new long[n];
        for (int i = 0; i < n; i++) a[i] = in.nextLong();
        for (int i = 0; i < n; i++) b[i] = in.nextLong();
        int[][] pipes = new int[m][2];
        for (int[] p : pipes) {
            p[0] = in.nextInt();
            p[1] = in.nextInt();
        }
        System.out.println(stuckGroups(a, b, pipes));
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
