import java.io.*;
import java.util.*;

public class Main {
    static long neighbourPairs(int n, int[] p) {
        int[] cycle = new int[n], step = new int[n], size = new int[n];
        Arrays.fill(cycle, -1);
        int cycles = 0;
        for (int first = 0; first < n; first++) {
            if (cycle[first] >= 0) continue;
            int at = first, length = 0;
            while (cycle[at] < 0) {
                cycle[at] = cycles;
                step[at] = length++;
                at = p[at] - 1;
            }
            size[cycles++] = length;
        }
        HashSet<Long> classes = new HashSet<>();
        long total = 0;
        for (int x = 0; x + 1 < n; x++) {
            int u = x, v = x + 1;
            if (cycle[u] > cycle[v]) {
                u = x + 1;
                v = x;
            }
            int a = cycle[u], b = cycle[v];
            long d, pairs;
            if (a == b) {
                long length = size[a];
                d = ((step[v] - step[u]) % length + length) % length;
                d = Math.min(d, length - d);
                pairs = 2 * d == length ? length / 2 : length;
            } else {
                int g = size[a], h = size[b];
                while (h != 0) {
                    int rest = g % h;
                    g = h;
                    h = rest;
                }
                d = ((step[v] - step[u]) % g + g) % g;
                pairs = (long) (size[a] / g) * size[b];
            }
            long key = (a * 100000L + b) * 100000L + d;
            if (classes.add(key)) total += pairs;  // viz: add
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] p = new int[n];
        for (int i = 0; i < n; i++) p[i] = in.nextInt();
        System.out.println(neighbourPairs(n, p));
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
